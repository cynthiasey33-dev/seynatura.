import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Download, Upload, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Field, PageHeader, Panel, fieldClass } from "@/components/common";
import { ConfirmDelete } from "@/components/ConfirmDelete";
import { actions, exportJson, parseBackup, safeWrite, todayStr, useAppData, useHydrated } from "@/lib/storage";
import { createBillingPortalSession, createCheckoutSession, currentAccount, fetchPremiumStatus, handleRecoveryRedirect, requestPasswordReset, resendSignupConfirmation, signIn, signOut, signUp, syncGarden, updateAccountPassword, deleteAccount, type PremiumPlan } from "@/lib/cloud";

export const Route = createFileRoute("/profil")({
  head: () => ({ meta: [{ title: "Profil — Seynatura" }, { name: "description", content: "Préférences et sauvegarde de vos données." }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const hydrated = useHydrated();
  const data = useAppData();
  const s = data.settings;
  const fileRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [creating, setCreating] = useState(false);
  const [account, setAccount] = useState(() => currentAccount());
  const [cloudBusy, setCloudBusy] = useState(false);
  const [resendBusy, setResendBusy] = useState(false);
  const [resetBusy, setResetBusy] = useState(false);
  const [resetRequested, setResetRequested] = useState(false);
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [cloudMessage, setCloudMessage] = useState("");
  const [billingPlan, setBillingPlan] = useState<PremiumPlan | null>(null);
  const [premiumActive, setPremiumActive] = useState(false);
  const [portalBusy, setPortalBusy] = useState(false);
  const [deletePhrase, setDeletePhrase] = useState("");
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteBusy, setDeleteBusy] = useState(false);
  const startPremiumCheckout = async (plan: PremiumPlan) => {
    if (!account) { setCloudMessage("Connectez-vous à votre compte pour souscrire à Seynatura Premium."); return; }
    setBillingPlan(plan);
    try {
      const url = await createCheckoutSession(plan);
      window.location.assign(url);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Le paiement n’est pas encore disponible.");
    } finally { setBillingPlan(null); }
  };
  useEffect(() => {
    const recovered = handleRecoveryRedirect();
    setRecoveryMode(recovered);
    setAccount(currentAccount());
    if (recovered) setCloudMessage("Choisissez votre nouveau mot de passe ci-dessous.");
  }, []);
  useEffect(() => {
    let cancelled = false;
    if (!account) {
      setPremiumActive(false);
      return;
    }
    fetchPremiumStatus()
      .then((active) => { if (!cancelled) setPremiumActive(active); })
      .catch(() => { if (!cancelled) setPremiumActive(false); });
    return () => { cancelled = true; };
  }, [account]);
  const managePremium = async () => {
    setPortalBusy(true);
    try {
      const url = await createBillingPortalSession();
      window.location.assign(url);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Impossible d'ouvrir la gestion de l'abonnement.");
    } finally {
      setPortalBusy(false);
    }
  };
  const connectCloud = async () => {
    setCloudBusy(true); setCloudMessage("");
    try {
      let user;
      if (creating) {
        const result = await signUp(email.trim(), password);
        if (result.needsEmailConfirmation) {
          setCloudMessage("Compte créé. Confirmez votre adresse e-mail, puis revenez vous connecter.");
          return;
        }
        user = result.user;
      } else {
        user = await signIn(email.trim(), password);
      }
      setAccount(user);
      const synced = await syncGarden(data);
      actions.replaceAll(synced.data);
      const messages = { uploaded: "Votre jardin a été sauvegardé dans le cloud.", restored: "Votre jardin cloud a été restauré sur cet appareil.", merged: "Vos jardins local et cloud ont été fusionnés et sauvegardés.", unchanged: "Jardin synchronisé." };
      setCloudMessage(messages[synced.direction]);
    } catch (error) {
      setCloudMessage(error instanceof Error ? error.message : "Connexion impossible.");
    } finally { setCloudBusy(false); }
  };
  const sendPasswordReset = async () => {
    setResetBusy(true);
    setCloudMessage("");
    try {
      await requestPasswordReset(email.trim());
      setResetRequested(true);
      setCloudMessage("Si un compte correspond à cette adresse, un lien de réinitialisation vient d'être envoyé. Vérifiez aussi vos courriers indésirables.");
    } catch (error) {
      setCloudMessage(error instanceof Error ? error.message : "Impossible d'envoyer le lien pour le moment.");
    } finally { setResetBusy(false); }
  };
  const saveNewPassword = async () => {
    if (newPassword.length < 8) { setCloudMessage("Le mot de passe doit contenir au moins 8 caractères."); return; }
    if (newPassword !== confirmPassword) { setCloudMessage("Les deux mots de passe ne correspondent pas."); return; }
    setResetBusy(true);
    setCloudMessage("");
    try {
      await updateAccountPassword(newPassword);
      setRecoveryMode(false);
      setNewPassword("");
      setConfirmPassword("");
      setCloudMessage("Mot de passe modifié. Vous êtes connecté à votre compte.");
      setAccount(currentAccount());
    } catch (error) {
      setCloudMessage(error instanceof Error ? error.message : "Impossible de modifier le mot de passe.");
    } finally { setResetBusy(false); }
  };
  const resendConfirmation = async () => {
    setResendBusy(true);
    setCloudMessage("");
    try {
      await resendSignupConfirmation(email.trim());
      setCloudMessage("Demande de renvoi effectuée. Vérifiez votre boîte de réception et vos courriers indésirables.");
    } catch (error) {
      setCloudMessage(error instanceof Error ? error.message : "Impossible de renvoyer le mail pour le moment.");
    } finally {
      setResendBusy(false);
    }
  };
  const synchronize = async () => {
    setCloudBusy(true); setCloudMessage("");
    try {
      const synced = await syncGarden(data);
      actions.replaceAll(synced.data);
      setCloudMessage(synced.direction === "restored" ? "Jardin restauré depuis le cloud." : synced.direction === "merged" ? "Jardins fusionnés et sauvegardés." : "Jardin sauvegardé dans le cloud.");
    } catch (error) { setCloudMessage(error instanceof Error ? error.message : "Synchronisation impossible."); }
    finally { setCloudBusy(false); }
  };
  const set = (p: Partial<typeof s>) => safeWrite(() => actions.updateSettings(p), (m) => toast.error(m));

  const download = () => {
    const blob = new Blob([exportJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `seynatura-${todayStr()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast.success("Sauvegarde exportée");
  };

  return (
    <>
      <PageHeader title="Profil" subtitle="Préférences et données" />
      <Panel title="Installer Seynatura sur votre iPhone ou iPad">
        <p className="text-sm text-muted-foreground">Ajoutez Seynatura à votre écran d’accueil pour l’ouvrir comme une application, sans passer par l’App Store.</p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">
          <li>Ouvrez <strong>seynatura.vercel.app</strong> dans Safari (pas dans un navigateur intégré à une autre application).</li>
          <li>Appuyez sur le bouton <strong>Partager</strong> — le carré avec la flèche vers le haut.</li>
          <li>Faites défiler puis choisissez <strong>Sur l’écran d’accueil</strong>.</li>
          <li>Activez <strong>Ouvrir comme app web</strong> si l’option apparaît, puis appuyez sur <strong>Ajouter</strong>.</li>
        </ol>
        <p className="mt-3 text-xs text-muted-foreground">L’icône Seynatura apparaîtra sur votre écran d’accueil. L’installation est gratuite.</p>
      </Panel>
      <Panel title="Compte et synchronisation">
        {account ? (
          <div className="space-y-3">
            <p className="text-sm">Connecté en tant que <strong>{account.email || "utilisateur Seynatura"}</strong>.</p>
            <p className="text-sm text-muted-foreground">Vos plantes, observations, tâches et préférences sont sauvegardées automatiquement sur votre compte après chaque modification.</p>
            <div className="flex flex-wrap gap-2">
              <Button onClick={synchronize} disabled={cloudBusy}>{cloudBusy ? "Synchronisation…" : "Synchroniser mon jardin"}</Button>
              <Button variant="outline" onClick={async () => { try { await signOut(); } finally { setAccount(null); setCloudMessage("Déconnecté. Les données de cet appareil sont conservées."); } }}>Se déconnecter</Button>
            </div>
            <div className="mt-4 rounded-xl border border-destructive/40 p-4">
              <h3 className="font-semibold text-destructive">Supprimer définitivement mon compte</h3>
              <p className="mt-1 text-sm text-muted-foreground">Cette action supprime votre compte, votre jardin synchronisé et les données associées. Elle est irréversible. Exportez d’abord votre sauvegarde JSON si vous souhaitez la conserver. Tout abonnement Stripe encore en cours doit être résilié avant la suppression.</p>
              <div className="mt-3 space-y-3">
                <Field label="Mot de passe actuel (confirmation de sécurité)">
                  <input className={fieldClass} type="password" autoComplete="current-password" value={deletePassword} onChange={(e) => setDeletePassword(e.target.value)} />
                </Field>
                <Field label="Tapez SUPPRIMER pour confirmer">
                  <input className={fieldClass} value={deletePhrase} onChange={(e) => setDeletePhrase(e.target.value)} autoComplete="off" />
                </Field>
                <Button variant="destructive" disabled={deleteBusy || deletePhrase !== "SUPPRIMER" || !deletePassword || !account.email} onClick={async () => {
                  if (!window.confirm("Confirmer la suppression définitive du compte et de toutes les données synchronisées ?")) return;
                  setDeleteBusy(true);
                  setCloudMessage("");
                  try {
                    await signIn(account.email!, deletePassword);
                    await deleteAccount();
                    setAccount(null);
                    setDeletePhrase("");
                    setDeletePassword("");
                    setCloudMessage("Compte et données synchronisées supprimés. Les données locales Seynatura de cet appareil ont également été effacées.");
                  } catch (error) {
                    setCloudMessage(error instanceof Error ? error.message : "Suppression impossible.");
                  } finally {
                    setDeleteBusy(false);
                  }
                }}>
                  <Trash2 /> {deleteBusy ? "Suppression…" : "Supprimer mon compte"}
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">Créez un compte ou connectez-vous pour retrouver votre jardin sur vos appareils. La première synchronisation fusionne les données existantes au lieu de les effacer.</p>
            <Field label="Adresse e-mail"><input className={fieldClass} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
            <Field label="Mot de passe"><input className={fieldClass} type="password" autoComplete={creating ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={creating} onChange={(e) => setCreating(e.target.checked)} /> Créer un nouveau compte</label>
            <Button onClick={connectCloud} disabled={cloudBusy || !email.trim() || password.length < 6}>{cloudBusy ? "Connexion…" : creating ? "Créer mon compte" : "Me connecter"}</Button>
            {!creating && <Button type="button" variant="ghost" onClick={sendPasswordReset} disabled={resetBusy || !email.trim()}>
              {resetBusy ? "Envoi…" : "Mot de passe oublié ?"}
            </Button>}
            {resetRequested && <p className="text-xs text-muted-foreground">Le lien vous ramènera ici pour choisir un nouveau mot de passe.</p>}
            <Button type="button" variant="outline" onClick={resendConfirmation} disabled={resendBusy || !email.trim()}>
              {resendBusy ? "Envoi…" : "Renvoyer le mail de confirmation"}
            </Button>
          </div>
        )}
        {recoveryMode && (
          <div className="mt-4 space-y-3 rounded-xl border p-4">
            <h3 className="font-semibold">Nouveau mot de passe</h3>
            <Field label="Nouveau mot de passe"><input className={fieldClass} type="password" autoComplete="new-password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} /></Field>
            <Field label="Confirmer le mot de passe"><input className={fieldClass} type="password" autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} /></Field>
            <Button onClick={saveNewPassword} disabled={resetBusy || newPassword.length < 8 || !confirmPassword}>{resetBusy ? "Modification…" : "Enregistrer le nouveau mot de passe"}</Button>
          </div>
        )}
        {cloudMessage && <p role="status" className="mt-3 text-sm text-muted-foreground">{cloudMessage}</p>}
      </Panel>
      <Panel title="Seynatura Premium">
        <p className="mb-4 text-sm text-muted-foreground">Débloquez les fiches botaniques détaillées, leurs conseils saisonniers et leurs sources. Offre de lancement : 0,99 € par mois, sans engagement.</p>
        <div className="grid gap-3 sm:grid-cols-3">
          {([
            { id: "premium_monthly", title: "Mensuel", detail: "0,99 € / mois · sans engagement" },
            { id: "premium_yearly", title: "Annuel", detail: "Renouvellement chaque année" },
            { id: "lifetime", title: "Accès à vie", detail: "Paiement unique" },
          ] as const).map((offer) => (
            <div key={offer.id} className="rounded-xl border p-4">
              <h3 className="font-semibold">{offer.title}</h3>
              <p className="mb-3 mt-1 text-xs text-muted-foreground">{offer.id === "premium_monthly" ? offer.detail : "Bientôt disponible"}</p>
              <Button className="w-full" variant="outline" disabled={offer.id !== "premium_monthly" || !account || billingPlan !== null} onClick={() => startPremiumCheckout(offer.id)}>
                {offer.id !== "premium_monthly" ? "Bientôt" : billingPlan === offer.id ? "Préparation…" : "Choisir"}
              </Button>
            </div>
          ))}
        </div>
        {!account && <p className="mt-3 text-xs text-muted-foreground">Connectez-vous pour accéder au paiement Premium.</p>}
        {account && (
          <div className="mt-4 rounded-xl bg-secondary/60 p-3">
            {premiumActive ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium">Votre abonnement Premium est actif.</p>
                <Button variant="outline" onClick={managePremium} disabled={portalBusy}>
                  {portalBusy ? "Ouverture…" : "Gérer ou résilier"}
                </Button>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">Après souscription, vous pourrez gérer votre moyen de paiement et résilier votre abonnement depuis cette page.</p>
            )}
          </div>
        )}
      </Panel>
      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="Préférences">
          {hydrated && (
            <div className="flex flex-col gap-4">
              <Field label="Prénom ou nom affiché"><input className={fieldClass} defaultValue={s.displayName} onBlur={(e) => set({ displayName: e.target.value.trim() })} /></Field>
              <Field label="Hémisphère" hint="Détermine les saisons.">
                <select className={fieldClass} value={s.hemisphere} onChange={(e) => set({ hemisphere: e.target.value as "nord" | "sud" })}>
                  <option value="nord">Nord</option><option value="sud">Sud</option>
                </select>
              </Field>
              <Field label="Région"><input className={fieldClass} defaultValue={s.region} onBlur={(e) => set({ region: e.target.value.trim() })} /></Field>
              <Field label="Type de jardin"><input className={fieldClass} placeholder="Balcon, potager, verger…" defaultValue={s.gardenType} onBlur={(e) => set({ gardenType: e.target.value.trim() })} /></Field>
              <label className="flex items-center justify-between gap-3 text-sm"><span>Afficher la Lune (tradition) dans le calendrier</span><Switch checked={s.showLunar} onCheckedChange={(v) => set({ showLunar: v })} /></label>
            </div>
          )}
        </Panel>
        <Panel title="Sauvegarde">
          <p className="text-sm text-muted-foreground">Données sur cet appareil : {data.plants.length} plante(s), {data.journal.length} observation(s), {data.tasks.length} tâche(s).</p>
          <div className="mt-4 flex flex-col gap-2">
            <Button onClick={download}><Download /> Exporter en JSON</Button>
            <Button variant="outline" onClick={() => fileRef.current?.click()}><Upload /> Importer un fichier JSON</Button>
            <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only" aria-label="Fichier de sauvegarde" onChange={async (e) => {
              const f = e.target.files?.[0]; e.target.value = "";
              if (!f) return;
              try {
                const parsed = parseBackup(await f.text());
                if (!window.confirm("Remplacer toutes les données actuelles par ce fichier ?")) return;
                if (safeWrite(() => actions.replaceAll(parsed), (m) => toast.error(m))) toast.success("Données importées");
              } catch (err) { toast.error(err instanceof Error ? err.message : "Import impossible."); }
            }} />
            <ConfirmDelete title="Effacer toutes les données ?" description="Plantes, journal, tâches et préférences seront supprimés de cet appareil. Exportez d'abord si besoin." confirmLabel="Tout effacer"
              onConfirm={() => { actions.reset(); toast.success("Données effacées"); }}
              trigger={<Button variant="ghost" className="text-destructive">Effacer toutes les données</Button>} />
          </div>
        </Panel>
      </div>
    </>
  );
}