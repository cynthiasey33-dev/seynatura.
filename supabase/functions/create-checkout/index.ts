import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const headers = {
  "Access-Control-Allow-Origin": "https://seynatura.vercel.app",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
};

const PREMIUM_MONTHLY_PRICE_ID = "price_1Uo4VwLzUq5uRSP0aIiAwHIg";

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "POST") return json({ error: "Méthode non autorisée." }, 405);

  const authorization = req.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return json({ error: "Connexion requise." }, 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const stripeSecret = Deno.env.get("STRIPE_SECRET_KEY");
  const appUrl = Deno.env.get("APP_URL") ?? "https://seynatura.vercel.app";
  const missing = [
    !supabaseUrl && "SUPABASE_URL",
    !anonKey && "SUPABASE_ANON_KEY",
    !stripeSecret && "STRIPE_SECRET_KEY",
  ].filter(Boolean);
  if (missing.length) {
    console.error("create-checkout missing configuration:", missing.join(", "));
    return json({ error: "Configuration manquante : " + missing.join(", ") }, 503);
  }

  const token = authorization.slice(7);
  const auth = createClient(supabaseUrl!, anonKey!, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await auth.auth.getUser(token);
  if (error || !data.user) return json({ error: "Session invalide." }, 401);

  let body: { plan?: string };
  try { body = await req.json(); } catch { return json({ error: "Requête invalide." }, 400); }
  if (body.plan !== "premium_monthly") return json({ error: "Offre inconnue." }, 400);

  const params = new URLSearchParams();
  params.set("mode", "subscription");
  params.set("line_items[0][price]", PREMIUM_MONTHLY_PRICE_ID);
  params.set("line_items[0][quantity]", "1");
  params.set("client_reference_id", data.user.id);
  params.set("metadata[user_id]", data.user.id);
  params.set("metadata[plan]", "premium_monthly");
  params.set("subscription_data[metadata][user_id]", data.user.id);
  params.set("subscription_data[metadata][plan]", "premium_monthly");
  params.set("success_url", `${appUrl}/profil?premium=success`);
  params.set("cancel_url", `${appUrl}/bibliotheque?premium=cancelled`);
  if (data.user.email) params.set("customer_email", data.user.email);

  let response: Response;
  try {
    response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${stripeSecret!}`,
        "Content-Type": "application/x-www-form-urlencoded",
        "Idempotency-Key": crypto.randomUUID(),
      },
      body: params,
    });
  } catch (e) {
    console.error("Stripe network error", e instanceof Error ? e.message : String(e));
    return json({ error: "Connexion à Stripe impossible. Réessaie dans un instant." }, 502);
  }

  const session = await response.json().catch(() => ({}));
  if (!response.ok || typeof session.url !== "string") {
    const stripeError = session?.error ?? {};
    console.error("Stripe Checkout rejected", JSON.stringify({
      status: response.status,
      type: stripeError.type ?? null,
      code: stripeError.code ?? null,
      message: stripeError.message ?? null,
      param: stripeError.param ?? null,
      request_id: response.headers.get("request-id"),
    }));
    return json({
      error: "Stripe refuse la création de session.",
      stripe_status: response.status,
      stripe_message: stripeError.message ?? "Motif non communiqué par Stripe.",
      stripe_code: stripeError.code ?? null,
    }, 502);
  }

  return json({ url: session.url });
});