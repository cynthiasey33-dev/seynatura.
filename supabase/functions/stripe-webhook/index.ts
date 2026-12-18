import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

function readKeySet(name: string): string | undefined {
  const raw = Deno.env.get(name);
  if (!raw) return undefined;
  try {
    const parsed = JSON.parse(raw);
    return parsed.default ?? Object.values(parsed)[0] as string | undefined;
  } catch {
    return raw;
  }
}

function hex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function validStripeSignature(payload: string, header: string, secret: string): Promise<boolean> {
  const parts = header.split(",").map((part) => part.trim());
  const timestamp = parts.find((part) => part.startsWith("t="))?.slice(2);
  const signatures = parts.filter((part) => part.startsWith("v1=")).map((part) => part.slice(3));
  if (!timestamp || signatures.length === 0 || !/^\d+$/.test(timestamp)) return false;
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const digest = new Uint8Array(await crypto.subtle.sign("HMAC", key,
    new TextEncoder().encode(`${timestamp}.${payload}`)));
  const expected = hex(digest);
  return signatures.some((signature) => constantTimeEqual(signature, expected));
}

function statusForSubscription(status: string): string {
  if (["active", "trialing", "past_due", "canceled"].includes(status)) return status;
  return "inactive";
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const signature = req.headers.get("Stripe-Signature");
  const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET");
  const premiumMonthlyPriceId = "price_1Uo4VwLzUq5uRSP0aIiAwHIg";
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRole = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? readKeySet("SUPABASE_SECRET_KEYS");
  if (!signature || !webhookSecret || !supabaseUrl || !serviceRole) {
    return new Response("Webhook not configured", { status: 503 });
  }

  const payload = await req.text();
  if (!await validStripeSignature(payload, signature, webhookSecret)) {
    return new Response("Invalid signature", { status: 400 });
  }

  let event: any;
  try { event = JSON.parse(payload); } catch { return new Response("Invalid payload", { status: 400 }); }
  if (typeof event.id !== "string" || typeof event.type !== "string") {
    return new Response("Invalid event", { status: 400 });
  }

  const admin = createClient(supabaseUrl, serviceRole, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { error: claimError } = await admin.from("stripe_webhook_events")
    .insert({ event_id: event.id, event_type: event.type });
  if (claimError) {
    const { data: prior } = await admin.from("stripe_webhook_events")
      .select("processed_at").eq("event_id", event.id).maybeSingle();
    if (prior?.processed_at) return Response.json({ received: true, duplicate: true });
    console.error("Webhook event claim failed", claimError.message);
    return new Response("Event processing should be retried", { status: 500 });
  }

  const fail = async (message: string) => {
    await admin.from("stripe_webhook_events").delete().eq("event_id", event.id);
    console.error(message);
    return new Response("Webhook processing failed", { status: 500 });
  };

  try {
    const object = event.data?.object;
    let row: Record<string, unknown> | null = null;

    if (event.type.startsWith("customer.subscription.")) {
      const subscription = object;
      const priceId = subscription?.items?.data?.[0]?.price?.id;
      const userId = subscription?.metadata?.user_id;
      const plan = subscription?.metadata?.plan;
      if (plan === "premium_monthly" && priceId === premiumMonthlyPriceId && userId) {
        row = {
          user_id: userId,
          plan: "premium_monthly",
          status: statusForSubscription(subscription.status),
          current_period_end: subscription.current_period_end
            ? new Date(subscription.current_period_end * 1000).toISOString() : null,
          stripe_customer_id: typeof subscription.customer === "string" ? subscription.customer : subscription.customer?.id,
          stripe_subscription_id: subscription.id,
          cancel_at_period_end: subscription.cancel_at_period_end === true,
          updated_at: new Date().toISOString(),
        };
      } else if (subscription?.id) {
        const { data: existing, error } = await admin.from("user_entitlements")
          .select("user_id, plan").eq("stripe_subscription_id", subscription.id).maybeSingle();
        if (error) return await fail("Subscription entitlement lookup failed: " + error.message);
        if (existing?.plan === "premium_monthly") {
          row = {
            user_id: existing.user_id,
            plan: "premium_monthly",
            status: statusForSubscription(subscription.status),
            current_period_end: subscription.current_period_end
              ? new Date(subscription.current_period_end * 1000).toISOString() : null,
            stripe_customer_id: typeof subscription.customer === "string" ? subscription.customer : subscription.customer?.id,
            stripe_subscription_id: subscription.id,
            cancel_at_period_end: subscription.cancel_at_period_end === true,
            updated_at: new Date().toISOString(),
          };
        }
      }
    } else if (event.type === "invoice.paid" || event.type === "invoice.payment_failed") {
      const invoice = object;
      const sub = invoice?.subscription;
      const subscriptionId = typeof sub === "string" ? sub : sub?.id;
      if (subscriptionId) {
        const { data: existing, error } = await admin.from("user_entitlements")
          .select("user_id, plan, current_period_end, stripe_customer_id, cancel_at_period_end")
          .eq("stripe_subscription_id", subscriptionId).maybeSingle();
        if (error) return await fail("Invoice entitlement lookup failed: " + error.message);
        if (existing?.plan === "premium_monthly") {
          row = {
            user_id: existing.user_id,
            plan: "premium_monthly",
            status: event.type === "invoice.paid" ? "active" : "past_due",
            current_period_end: existing.current_period_end,
            stripe_customer_id: existing.stripe_customer_id,
            stripe_subscription_id: subscriptionId,
            cancel_at_period_end: existing.cancel_at_period_end,
            updated_at: new Date().toISOString(),
          };
        }
      }
    }

    if (row) {
      const { error } = await admin.from("user_entitlements").upsert(row, { onConflict: "user_id" });
      if (error) return await fail("Entitlement upsert failed: " + error.message);
    }

    const { error: markError } = await admin.from("stripe_webhook_events")
      .update({ processed_at: new Date().toISOString() }).eq("event_id", event.id);
    if (markError) return await fail("Webhook event finalization failed: " + markError.message);

    return Response.json({ received: true, ignored: !row });
  } catch (error) {
    return await fail("Webhook handler exception: " + String(error));
  }
});