import { Link } from "@tanstack/react-router";
import { sendContactMessage } from "@/lib/cloud";
import type { FormEvent, ReactNode } from "react";
import { useState } from "react";
import { BookOpen, CalendarDays, Home, Leaf, NotebookPen, Sprout, Stethoscope, UserRound, X, Mail, Newspaper } from "lucide-react";

const NAV = [
  { to: "/", label: "Accueil", icon: Home },
  { to: "/plantes", label: "Mes plantes", short: "Plantes", icon: Sprout },
  { to: "/bibliotheque", label: "Bibliothèque botanique", short: "Biblio.", icon: BookOpen },
  { to: "/calendrier", label: "Calendrier", icon: CalendarDays },
  { to: "/journal", label: "Journal", icon: NotebookPen },
  { to: "/conseils", label: "Conseils", short: "Conseils", icon: Newspaper },
  { to: "/diagnostic", label: "Diagnostic", icon: Stethoscope },
  { to: "/profil", label: "Profil", icon: UserRound },
] as const;

function ContactDialog({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [sending, setSending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Merci de remplir les trois champs.");
      return;
    }
    setError("");
    setSending(true);
    try {
      await sendContactMessage({ name: name.trim(), email: email.trim(), message: message.trim(), website });
      setSuccess(true);
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Le message n’a pas pu être envoyé.");
    } finally {
      setSending(false);
    }
  }
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="contact-title" className="w-full max-w-lg rounded-2xl border border-border bg-background p-5 shadow-2xl">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div><h2 id="contact-title" className="font-serif text-2xl font-semibold text-foreground">Nous contacter</h2><p className="mt-1 text-sm text-muted-foreground">Une question ? Écrivez-nous.</p></div>
          <button type="button" onClick={onClose} aria-label="Fermer" className="rounded-full p-2 text-muted-foreground hover:bg-muted"><X className="size-5" /></button>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <div><label htmlFor="contact-name" className="mb-1 block text-sm font-medium">Votre nom</label><input id="contact-name" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm" /></div>
          <div><label htmlFor="contact-email" className="mb-1 block text-sm font-medium">Votre e-mail</label><input id="contact-email" type="email" required maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm" /></div>
          <div><label htmlFor="contact-message" className="mb-1 block text-sm font-medium">Votre message</label><textarea id="contact-message" required maxLength={5000} rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full resize-y rounded-lg border border-input bg-background px-3 py-2 text-sm" /></div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          {success && <p role="status" className="text-sm font-medium text-emerald-700">Votre message a bien été envoyé. Merci !</p>}
          <p className="text-xs text-muted-foreground">Votre message sera envoyé directement à l’équipe Seynatura.</p>
          <div className="flex justify-end gap-2"><button type="button" onClick={onClose} className="rounded-lg border border-border px-4 py-2 text-sm">Fermer</button><button type="submit" disabled={sending} className="inline-flex items-center gap-2 rounded-lg bg-forest px-4 py-2 text-sm font-medium text-white disabled:opacity-60"><Mail className="size-4" /> {sending ? "Envoi…" : "Envoyer le message"}</button></div>
        </form>
      </section>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [contactOpen, setContactOpen] = useState(false);
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col bg-forest p-6 text-sidebar-foreground lg:flex">
        <Link to="/" className="mb-10 flex items-center gap-2">
          <Leaf className="size-7 text-sidebar-primary" aria-hidden />
          <span className="font-serif text-3xl font-semibold">Seynatura</span>
        </Link>
        <nav aria-label="Navigation principale" className="flex flex-col gap-1">
          {NAV.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: to === "/" }}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[status=active]:bg-sidebar-accent data-[status=active]:text-sidebar-primary"
            >
              <Icon className="size-4" aria-hidden />
              {label}
            </Link>
          ))}
        </nav>
        <p className="mt-auto text-xs text-sidebar-foreground/60">
          Données conservées sur cet appareil et synchronisées sur votre compte si vous êtes connecté.
        </p>
      </aside>

      <header className="sticky top-0 z-30 flex items-center gap-2 bg-forest px-4 py-3 text-sidebar-foreground lg:hidden">
        <Leaf className="size-5 text-sidebar-primary" aria-hidden />
        <Link to="/" className="font-serif text-2xl font-semibold">Seynatura</Link>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 pb-28 pt-6 sm:px-6 lg:px-10 lg:pb-12 lg:pt-10">
        {children}
        <footer className="mt-10 border-t border-border pt-5 text-xs text-muted-foreground">
          <nav aria-label="Informations et conditions" className="flex flex-wrap gap-x-4 gap-y-2">
            <Link to="/informations-legales" className="underline underline-offset-4 hover:text-foreground">Informations légales</Link>
            <Link to="/confidentialite" className="underline underline-offset-4 hover:text-foreground">Confidentialité</Link>
            <Link to="/conditions" className="underline underline-offset-4 hover:text-foreground">Conditions d’utilisation et de vente</Link>
          </nav>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3"><p>Seynatura · Cultiver le vivant.</p><button type="button" onClick={() => setContactOpen(true)} className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-foreground"><Mail className="size-3.5" /> Nous contacter</button></div>
        </footer>
      </main>
      {contactOpen && <ContactDialog onClose={() => setContactOpen(false)} />}

      <nav
        aria-label="Navigation principale"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-8 border-t border-sidebar-border bg-sidebar pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        {NAV.map(({ to, label, icon: Icon, ...rest }) => (
          <Link
            key={to}
            to={to}
            aria-label={label}
            activeOptions={{ exact: to === "/" }}
            className="flex flex-col items-center gap-1 py-2 text-[9px] text-sidebar-foreground/70 data-[status=active]:text-sidebar-primary"
          >
            <Icon className="size-5" aria-hidden />
            <span className="max-w-full truncate px-0.5">{"short" in rest ? rest.short : label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}