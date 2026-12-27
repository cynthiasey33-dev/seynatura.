import type { AppData } from "./types";
import { clearLocalData } from "./storage";

type AuthUser = { id: string; email?: string };
type AuthSession = {
  access_token: string;
  refresh_token: string;
  expires_at?: number;
  user: AuthUser;
};
const SESSION_KEY = "seynatura:auth:v1";
const API_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const API_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

function config() {
  if (!API_URL || !API_KEY) throw new Error("La connexion cloud n'est pas encore configurée.");
  return { url: API_URL.replace(/\/$/, ""), key: API_KEY };
}
function readSession(): AuthSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) as AuthSession : null;
  } catch { return null; }
}
function writeSession(session: AuthSession | null) {
  if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  else localStorage.removeItem(SESSION_KEY);
}
async function authFetch(path: string, body: unknown) {
  const { url, key } = config();
  const response = await fetch(`${url}/auth/v1/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: key },
    body: JSON.stringify(body),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.msg || result.message || result.error_description || "Connexion impossible.");
  return result;
}
async function validSession(): Promise<AuthSession> {
  const session = readSession();
  if (!session) throw new Error("Connectez-vous pour synchroniser votre jardin.");
  if (session.expires_at && session.expires_at > Math.floor(Date.now() / 1000) + 60) return session;
  const refreshed = await authFetch("token?grant_type=refresh_token", { refresh_token: session.refresh_token });
  const next = { ...refreshed, expires_at: Math.floor(Date.now() / 1000) + (refreshed.expires_in || 3600) };
  writeSession(next);
  return next;
}
export function currentAccount() {
  const session = readSession();
  return session?.user ?? null;
}
export async function signUp(email: string, password: string) {
  const redirectTo = `${window.location.origin}/profil`;
  const result = await authFetch(`signup?redirect_to=${encodeURIComponent(redirectTo)}`, { email, password });
  if (result.access_token && result.refresh_token) {
    writeSession({ ...result, expires_at: Math.floor(Date.now() / 1000) + (result.expires_in || 3600) });
  }
  return { user: result.user as AuthUser, needsEmailConfirmation: !result.access_token };
}
export async function resendSignupConfirmation(email: string) {
  const redirectTo = `${window.location.origin}/profil`;
  await authFetch("resend", {
    type: "signup",
    email,
    options: { emailRedirectTo: redirectTo },
  });
}

export async function requestPasswordReset(email: string) {
  const { url, key } = config();
  const redirectTo = `${window.location.origin}/profil`;
  const response = await fetch(`${url}/auth/v1/recover?redirect_to=${encodeURIComponent(redirectTo)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: key },
    body: JSON.stringify({ email }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.msg || result.message || "Impossible d'envoyer le lien de réinitialisation.");
}

export function handleRecoveryRedirect(): boolean {
  const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  if (params.get("type") !== "recovery") return false;
  const access_token = params.get("access_token");
  const refresh_token = params.get("refresh_token");
  if (!access_token || !refresh_token) return false;
  const expiresIn = Number(params.get("expires_in") || 3600);
  const userId = (() => {
    try {
      const payload = JSON.parse(atob(access_token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
      return typeof payload.sub === "string" ? payload.sub : "";
    } catch { return ""; }
  })();
  if (!userId) return false;
  writeSession({
    access_token,
    refresh_token,
    expires_at: Math.floor(Date.now() / 1000) + expiresIn,
    user: { id: userId },
  });
  window.history.replaceState(null, "", window.location.pathname + window.location.search);
  return true;
}

export async function updateAccountPassword(password: string) {
  const { url, key } = config();
  const session = await validSession();
  const response = await fetch(`${url}/auth/v1/user`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      apikey: key,
      Authorization: `Bearer ${session.access_token}`,
    },
    body: JSON.stringify({ password }),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.msg || result.message || "Impossible de modifier le mot de passe.");
}

export async function signIn(email: string, password: string) {
  const result = await authFetch("token?grant_type=password", { email, password });
  writeSession({ ...result, expires_at: Math.floor(Date.now() / 1000) + (result.expires_in || 3600) });
  return result.user as AuthUser;
}
export async function signOut() {
  const session = readSession();
  try {
    if (session?.access_token) {
      const { url, key } = config();
      await fetch(`${url}/auth/v1/logout`, {
        method: "POST",
        headers: { apikey: key, Authorization: `Bearer ${session.access_token}` },
      });
    }
  } finally {
    writeSession(null);
  }
}

export async function saveGardenSnapshot(data: AppData): Promise<void> {
  const { url, key } = config();
  const session = await validSession();
  const response = await fetch(`${url}/rest/v1/user_garden_snapshots?on_conflict=user_id`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${session.access_token}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=minimal",
    },
    body: JSON.stringify({
      user_id: session.user.id,
      payload: data,
      schema_version: 1,
      updated_at: new Date().toISOString(),
    }),
  });
  if (!response.ok) throw new Error("La sauvegarde cloud automatique a échoué.");
}
export async function syncGarden(localData: AppData): Promise<{ data: AppData; direction: "uploaded" | "restored" | "merged" | "unchanged" }> {
  const { url, key } = config();
  const session = await validSession();
  const headers = {
    apikey: key,
    Authorization: `Bearer ${session.access_token}`,
    "Content-Type": "application/json",
  };
  const response = await fetch(`${url}/rest/v1/user_garden_snapshots?select=payload,updated_at&user_id=eq.${session.user.id}`, { headers });
  if (!response.ok) throw new Error("Impossible de lire la sauvegarde cloud.");
  const rows = await response.json() as Array<{ payload: AppData; updated_at: string }>;
  const cloud = rows[0]?.payload;
  const localDeleted = localData.deleted ?? { plants: [], journal: [], tasks: [] };
  const hasLocal = localData.plants.length + localData.journal.length + localData.tasks.length + localDeleted.plants.length + localDeleted.journal.length + localDeleted.tasks.length > 0;
  if (!cloud) {
    const put = await fetch(`${url}/rest/v1/user_garden_snapshots?on_conflict=user_id`, {
      method: "POST", headers: { ...headers, Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({ user_id: session.user.id, payload: localData, schema_version: 1 }),
    });
    if (!put.ok) throw new Error("Impossible d'enregistrer le jardin dans le cloud.");
    return { data: localData, direction: "uploaded" };
  }
  if (!hasLocal) return { data: cloud, direction: "restored" };
  const mergeById = <T extends { id: string; updatedAt?: string; createdAt?: string }>(local: T[], remote: T[]) => {
    const map = new Map<string, T>();
    // Remote first, then local: the local copy wins exact timestamp ties.
    for (const item of [...remote, ...local]) {
      const previous = map.get(item.id);
      if (!previous || (item.updatedAt || item.createdAt || "") >= (previous.updatedAt || previous.createdAt || "")) map.set(item.id, item);
    }
    return [...map.values()];
  };
  const deleted = {
    plants: [...new Set([...(localDeleted.plants ?? []), ...(cloud.deleted?.plants ?? [])])],
    journal: [...new Set([...(localDeleted.journal ?? []), ...(cloud.deleted?.journal ?? [])])],
    tasks: [...new Set([...(localDeleted.tasks ?? []), ...(cloud.deleted?.tasks ?? [])])],
  };
  const merged: AppData = {
    version: 1,
    plants: mergeById(localData.plants, cloud.plants).filter((item) => !deleted.plants.includes(item.id)),
    journal: mergeById(localData.journal, cloud.journal).filter((item) => !deleted.journal.includes(item.id)),
    tasks: mergeById(localData.tasks, cloud.tasks).filter((item) => !deleted.tasks.includes(item.id)),
    settings: Object.values(localData.settings).some((v) => v !== "" && v !== false && v !== "nord")
      ? localData.settings : cloud.settings,
    deleted,
  };
  const put = await fetch(`${url}/rest/v1/user_garden_snapshots?on_conflict=user_id`, {
    method: "POST", headers: { ...headers, Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({ user_id: session.user.id, payload: merged, schema_version: 1 }),
  });
  if (!put.ok) throw new Error("La fusion a réussi localement, mais la sauvegarde cloud a échoué.");
  return { data: merged, direction: "merged" };
}

export type PremiumLibrarySheet = {
  slug: string;
  scientific_name: string;
  common_names: string[];
  description: string;
  sunlight?: { exposure?: string };
  watering?: { guidance?: string };
  soil?: { guidance?: string };
  seasonal_care?: { pruning?: string; seasonal_advice?: string };
  climate_notes?: { hardiness?: string };
  toxicity?: { pets?: string };
  sources: { title: string; url?: string }[];
};

export async function fetchPremiumLibrary(): Promise<{ premium: boolean; sheets: PremiumLibrarySheet[] }> {
  const { url, key } = config();
  const session = await validSession();
  const response = await fetch(`${url}/functions/v1/premium-library`, {
    method: "GET",
    headers: {
      apikey: key,
      Authorization: `Bearer ${session.access_token}`,
    },
    cache: "no-store",
  });
  const result = await response.json().catch(() => ({}));
  if (response.status === 403) return { premium: false, sheets: [] };
  if (!response.ok) {
    throw new Error(result.error || "Impossible de charger les fiches Premium.");
  }
  return {
    premium: result.premium === true,
    sheets: Array.isArray(result.sheets) ? result.sheets as PremiumLibrarySheet[] : [],
  };
}

export async function fetchPremiumStatus(): Promise<boolean> {
  const { url, key } = config();
  const session = await validSession();
  const response = await fetch(`${url}/functions/v1/create-portal-session`, {
    method: "GET",
    headers: { apikey: key, Authorization: `Bearer ${session.access_token}` },
    cache: "no-store",
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "Impossible de vérifier l'abonnement.");
  return result.active === true;
}

export async function createBillingPortalSession(): Promise<string> {
  const { url, key } = config();
  const session = await validSession();
  const response = await fetch(`${url}/functions/v1/create-portal-session`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${session.access_token}` },
    cache: "no-store",
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || typeof result.url !== "string") {
    throw new Error(result.error || "Impossible d'ouvrir la gestion de l'abonnement.");
  }
  return result.url;
}

export type PremiumPlan = "premium_monthly" | "premium_yearly" | "lifetime";

export async function createCheckoutSession(plan: PremiumPlan): Promise<string> {
  const { url, key } = config();
  const session = await validSession();
  const response = await fetch(`${url}/functions/v1/create-checkout`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${session.access_token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ plan }),
    cache: "no-store",
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || typeof result.url !== "string") {
    throw new Error(result.error || "Impossible de préparer le paiement.");
  }
  return result.url;
}


/** Permanently deletes the authenticated account and its cloud data. */
export async function deleteAccount(): Promise<void> {
  const { url, key } = config();
  const session = await validSession();
  const response = await fetch(`${url}/functions/v1/delete-account`, {
    method: "POST",
    headers: { apikey: key, Authorization: `Bearer ${session.access_token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ confirm: "DELETE_MY_ACCOUNT" }),
    cache: "no-store",
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.deleted !== true) throw new Error(result.error || "La suppression du compte a échoué.");
  writeSession(null);
  clearLocalData();
}

export async function sendContactMessage(input: { name: string; email: string; message: string; website?: string }): Promise<void> {
  const { url, key } = config();
  const response = await fetch(`${url}/functions/v1/contact-message`, {
    method: "POST",
    headers: { apikey: key, "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "Impossible d’envoyer le message.");
}
