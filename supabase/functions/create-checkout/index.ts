import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const headers = {
  "Access-Control-Allow-Origin": "https://seynatura.vercel.app",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
};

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
  if (!supabaseUrl || !anonKey || !stripeSecret) return json({ error: "Paiement non configuré pour le moment." }, 503);

  const token = authorization.slice(7);
  const auth = createClient(supabaseUrl, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await auth.auth.getUser(token);
  if (error || !data.user) return json({ error: "Session invalide." }, 401);

  let body: { plan?: string };
  try { body = await req.json(); } catch { return json({ error: "Requête invalide." }, 400); }
  const plan = body.plan;
  const priceEnv = plan === "premium_monthly" ? "STRIPE_PRICE_MONTHLY"
    : plan === "premium_yearly" ? "STRIPE_PRICE_YEARLY"
    : plan === "lifetime" ? "STRIPE_PRICE_LIFETIME" : null;
  if (!priceEnv) return json({ error: "Offre inconnue." }, 400);

  const priceId = Deno.env.get(priceEnv);
  if (!priceId) return json({ error: "Cette offre n'est pas encore configurée." }, 503);

  const recurring = plan !== "lifetime";
  const params = new URLSearchParams();
  params.set("mode", recurring ? "subscription" : "payment");
  params.set("line_items[0][price]", priceId);
  params.set("line_items[0][quantity]", "1");
  params.set("client_reference_id", data.user.id);
  params.set("metadata[user_id]", data.user.id);
  params.set("metadata[plan]", plan);
  params.set("success_url", `${appUrl}/profil?premium=success`);
  params.set("cancel_url", `${appUrl}/bibliotheque?premium=cancelled`);
  if (data.user.email) params.set("customer_email", data.user.email);
  if (recurring) {
    params.set("subscription_data[metadata][user_id]", data.user.id);
    params.set("subscription_data[metadata][plan]", plan);
  }

  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${stripeSecret}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "Idempotency-Key": crypto.randomUUID(),
    },
    body: params,
  });
  const session = await response.json().catch(() => ({}));
  if (!response.ok || typeof session.url !== "string") {
    return json({ error: "Impossible de créer la session de paiement." }, 502);
  }
  return json({ url: session.url });
});
