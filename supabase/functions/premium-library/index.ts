import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Content-Type": "application/json",
  "Cache-Control": "private, no-store, max-age=0",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: corsHeaders });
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
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "GET") return json({ error: "Méthode non autorisée." }, 405);

  const authorization = req.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return json({ error: "Connexion requise." }, 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const publishableKey = Deno.env.get("SUPABASE_ANON_KEY") ?? readKeySet("SUPABASE_PUBLISHABLE_KEYS");
  // Prefer the legacy service-role JWT with supabase-js; new sb_secret keys are not JWTs.
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? readKeySet("SUPABASE_SECRET_KEYS");
  if (!supabaseUrl || !publishableKey || !serviceRoleKey) {
    return json({ error: "Configuration serveur incomplète." }, 500);
  }

  const token = authorization.slice("Bearer ".length);
  const authClient = createClient(supabaseUrl, publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: userData, error: authError } = await authClient.auth.getUser(token);
  if (authError || !userData.user) return json({ error: "Session invalide." }, 401);

  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: entitlement, error: entitlementError } = await admin
    .from("user_entitlements")
    .select("plan,status,current_period_end")
    .eq("user_id", userData.user.id)
    .maybeSingle();

  if (entitlementError) return json({ error: "Impossible de vérifier l'abonnement." }, 500);

  const active = entitlement
    && ["active", "trialing"].includes(entitlement.status)
    && (!entitlement.current_period_end || new Date(entitlement.current_period_end).getTime() > Date.now());

  if (!active) return json({ error: "Accès Premium requis.", premium: false }, 403);

  const { data: sheets, error: sheetsError } = await admin
    .from("plant_species")
    .select("slug,scientific_name,common_names,description,sunlight,watering,soil,seasonal_care,climate_notes,toxicity,sources")
    .eq("is_premium", true)
    .in("editorial_status", ["published", "review"])
    .order("slug", { ascending: true });

  if (sheetsError) return json({ error: "Impossible de charger les fiches botaniques." }, 500);
  return json({ premium: true, sheets: sheets ?? [] });
});
