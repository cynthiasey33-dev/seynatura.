import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { BookOpen, CalendarDays, Home, Leaf, NotebookPen, Sprout, Stethoscope, UserRound } from "lucide-react";

const NAV = [
  { to: "/", label: "Accueil", icon: Home },
  { to: "/plantes", label: "Mes plantes", short: "Plantes", icon: Sprout },
  { to: "/bibliotheque", label: "Bibliothèque botanique", short: "Biblio.", icon: BookOpen },
  { to: "/calendrier", label: "Calendrier", icon: CalendarDays },
  { to: "/journal", label: "Journal", icon: NotebookPen },
  { to: "/diagnostic", label: "Diagnostic", icon: Stethoscope },
  { to: "/profil", label: "Profil", icon: UserRound },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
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
          <p className="mt-3">Seynatura · Cultiver le vivant.</p>
        </footer>
      </main>

      <nav
        aria-label="Navigation principale"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-7 border-t border-sidebar-border bg-sidebar pb-[env(safe-area-inset-bottom)] lg:hidden"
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