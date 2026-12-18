import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const headers = {
  "Access-Control-Allow-Origin": "https://seynatura.vercel.app",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
};

const PORTAL_CONFIGURATION_ID = "bpc_1Uo5WcLzUq5uRSP0JtyLLPZI";

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers });
}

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

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "GET" && req.method !== "POST") return json({ error: "Méthode non autorisée." }, 405);

  const authorization = req.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return json({ error: "Connexion requise." }, 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRole = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? readKeySet("SUPABASE_SECRET_KEYS");
  const stripeSecret = Deno.env.get("STRIPE_SECRET_KEY");
  if (!supabaseUrl || !anonKey || !serviceRole) return json({ error: "Configuration serveur incomplète." }, 503);

  const token = authorization.slice(7);
  const auth = createClient(supabaseUrl, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: userData, error: authError } = await auth.auth.getUser(token);
  if (authError || !userData.user) return json({ error: "Session invalide." }, 401);

  const admin = createClient(supabaseUrl, serviceRole, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: entitlement, error: entitlementError } = await admin
    .from("user_entitlements")
    .select("plan,status,current_period_end,stripe_customer_id")
    .eq("user_id", userData.user.id)
    .maybeSingle();

  if (entitlementError) {
    console.error("Premium entitlement lookup failed", entitlementError.message);
    return json({ error: "Impossible de vérifier l'abonnement." }, 500);
  }

  const active = entitlement?.plan === "premium_monthly"
    && ["active", "trialing"].includes(entitlement.status)
    && (!entitlement.current_period_end || new Date(entitlement.current_period_end).getTime() > Date.now());

  if (req.method === "GET") return json({ active });

  if (!active) return json({ error: "Aucun abonnement Premium actif sur ce compte." }, 403);
  if (!entitlement?.stripe_customer_id) return json({ error: "Le compte de facturation est introuvable." }, 409);
  if (!stripeSecret) return json({ error: "Configuration Stripe manquante." }, 503);

  const params = new URLSearchParams();
  params.set("customer", entitlement.stripe_customer_id);
  params.set("configuration", PORTAL_CONFIGURATION_ID);
  params.set("return_url", "https://seynatura.vercel.app/profil");

  let response: Response;
  try {
    response = await fetch("https://api.stripe.com/v1/billing_portal/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${stripeSecret}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params,
    });
  } catch (error) {
    console.error("Stripe billing portal network error", error instanceof Error ? error.message : String(error));
    return json({ error: "Connexion à Stripe impossible. Réessaie dans un instant." }, 502);
  }

  const session = await response.json().catch(() => ({}));
  if (!response.ok || typeof session.url !== "string") {
    const stripeError = session?.error ?? {};
    console.error("Stripe billing portal rejected", JSON.stringify({
      status: response.status,
      code: stripeError.code ?? null,
      message: stripeError.message ?? null,
    }));
    return json({ error: "Impossible d'ouvrir la gestion de l'abonnement." }, 502);
  }

  return json({ url: session.url });
});
