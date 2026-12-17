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

  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const digest = new Uint8Array(await crypto.subtle.sign(
    "HMAC", key, new TextEncoder().encode(`${timestamp}.${payload}`),
  ));
  const expected = hex(digest);
  return signatures.some((signature) => constantTimeEqual(signature, expected));
}

function planForPrice(priceId: string): string | null {
  if (priceId === Deno.env.get("STRIPE_PRICE_MONTHLY")) return "premium_monthly";
  if (priceId === Deno.env.get("STRIPE_PRICE_YEARLY")) return "premium_yearly";
  if (priceId === Deno.env.get("STRIPE_PRICE_LIFETIME")) return "lifetime";
  return null;
}

function allowedStatus(status: string): string {
  if (status === "active" || status === "trialing" || status === "past_due" || status === "canceled") return status;
  return "inactive";
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const signature = req.headers.get("Stripe-Signature");
  const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET");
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

  const admin = createClient(supabaseUrl, serviceRole, { auth: { persistSession: false, autoRefreshToken: false } });
  let row: Record<string, unknown> | null = null;

  if (event.type?.startsWith("customer.subscription.")) {
    const subscription = event.data?.object;
    const userId = subscription?.metadata?.user_id;
    const priceId = subscription?.items?.data?.[0]?.price?.id;
    const plan = planForPrice(priceId) ?? subscription?.metadata?.plan;
    if (userId && ["premium_monthly", "premium_yearly"].includes(plan)) {
      row = {
        user_id: userId,
        plan,
        status: allowedStatus(subscription.status),
        current_period_end: subscription.current_period_end
          ? new Date(subscription.current_period_end * 1000).toISOString()
          : null,
        stripe_customer_id: typeof subscription.customer === "string" ? subscription.customer : subscription.customer?.id,
        stripe_subscription_id: subscription.id,
        cancel_at_period_end: subscription.cancel_at_period_end === true,
        updated_at: new Date().toISOString(),
      };
    }
  } else if (event.type === "checkout.session.completed") {
    const session = event.data?.object;
    const userId = session?.metadata?.user_id ?? session?.client_reference_id;
    if (session?.mode === "payment" && session?.payment_status === "paid" && userId && session?.metadata?.plan === "lifetime") {
      row = {
        user_id: userId,
        plan: "lifetime",
        status: "active",
        current_period_end: null,
        stripe_customer_id: typeof session.customer === "string" ? session.customer : session.customer?.id,
        stripe_subscription_id: null,
        cancel_at_period_end: false,
        updated_at: new Date().toISOString(),
      };
    }
  }

  if (!row) return new Response(JSON.stringify({ received: true, ignored: true }), {
    headers: { "Content-Type": "application/json" },
  });

  const { error } = await admin.from("user_entitlements").upsert(row, { onConflict: "user_id" });
  if (error) {
    console.error("Entitlement upsert failed", error.message);
    return new Response("Unable to update entitlement", { status: 500 });
  }
  return new Response(JSON.stringify({ received: true }), { headers: { "Content-Type": "application/json" } });
});
