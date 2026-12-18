import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Info, Plus, LockKeyhole } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty, PageHeader, fieldClass } from "@/components/common";
import { LIBRARY, LIBRARY_CAPACITY, searchLibrary, type LibraryCategory } from "@/lib/library";
import { fetchPremiumLibrary, type PremiumLibrarySheet } from "@/lib/cloud";
import { CATEGORIES, categoryLabel } from "@/lib/types";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/bibliotheque")({
  head: () => pageHead("Bibliothèque botanique", "Fiches botaniques : plantes d'intérieur, agrumes, aromatiques et rosiers."),
  component: Bibliotheque,
});

const FILTERS = CATEGORIES.filter((c) => c.id !== "autre");

function Bibliotheque() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<LibraryCategory | "toutes">("toutes");
  const [details, setDetails] = useState<Record<string, PremiumLibrarySheet>>({});
  const [premiumState, setPremiumState] = useState<"idle" | "loading" | "locked" | "loaded" | "error">("idle");
  const [premiumMessage, setPremiumMessage] = useState("");
  const results = searchLibrary(q, cat);

  async function loadPremium() {
    setPremiumState("loading");
    setPremiumMessage("");
    try {
      const result = await fetchPremiumLibrary();
      if (!result.premium) {
        setPremiumState("locked");
        setPremiumMessage("Votre compte ne dispose pas encore d'un accès Premium actif.");
        return;
      }
      setDetails(Object.fromEntries(result.sheets.map((sheet) => [sheet.slug, sheet])));
      setPremiumState("loaded");
      setPremiumMessage("Vos fiches Premium sont chargées depuis l'espace sécurisé.");
    } catch (error) {
      setPremiumState("error");
      setPremiumMessage(error instanceof Error ? error.message : "Connexion nécessaire pour accéder aux fiches.");
    }
  }

  return (
    <>
      <PageHeader title="Bibliothèque botanique" subtitle={`${LIBRARY.length} fiches sur ${LIBRARY_CAPACITY} prévues`} />
      <div role="note" className="mb-5 flex gap-3 rounded-xl border border-wood/40 bg-accent/40 p-4 text-sm text-accent-foreground">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
        <p>La bibliothèque comprend des fiches vérifiées avec conseils et sources, ainsi que des entrées de catalogue encore en cours de documentation. Les détails Premium sont chargés uniquement après vérification de votre compte.</p>
      </div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Button size="sm" onClick={loadPremium} disabled={premiumState === "loading"}>
          <LockKeyhole className="mr-1 size-4" />
          {premiumState === "loading" ? "Vérification…" : premiumState === "loaded" ? "Actualiser mes fiches Premium" : "Accéder à mes fiches Premium"}
        </Button>
        {premiumMessage && <p role="status" className="text-sm text-muted-foreground">{premiumMessage}</p>}
      </div>
      <input className={`${fieldClass} mb-3`} placeholder="Rechercher (nom commun, nom latin)" aria-label="Rechercher dans la bibliothèque" value={q} onChange={(e) => setQ(e.target.value)} />
      <div role="group" aria-label="Filtrer par catégorie" className="mb-5 flex flex-wrap gap-2">
        {[{ id: "toutes" as const, label: "Toutes" }, ...FILTERS].map((c) => (
          <Button key={c.id} size="sm" variant={cat === c.id ? "default" : "outline"} aria-pressed={cat === c.id} onClick={() => setCat(c.id as LibraryCategory | "toutes")}>
            {c.label}
          </Button>
        ))}
      </div>
      {results.length === 0 && <Empty>Aucune fiche ne correspond à votre recherche.</Empty>}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((s) => {
          const detail = details[s.id];
          const exposure = detail?.sunlight?.exposure;
          const exposureLabel = exposure === "plein-soleil" ? "Plein soleil" : exposure === "mi-ombre" ? "Mi-ombre" : exposure === "ombre" ? "Ombre" : exposure === "lumiere-indirecte" ? "Lumière vive indirecte" : exposure;
          return (
            <li key={s.id} className="flex flex-col gap-2 rounded-2xl border bg-card p-5 shadow-soft">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="secondary">{categoryLabel(s.category)}</Badge>
                {s.status === "a_verifier" ? <Badge variant="outline" className="border-wood text-wood">À vérifier · première version</Badge> : <Badge>Vérifiée</Badge>}
              </div>
              <h2 className="text-2xl font-semibold text-primary">{s.commonName}</h2>
              <p className="text-sm italic text-muted-foreground">{s.latinName}</p>
              <p className="text-sm">{detail?.description ?? s.summary}</p>
              {detail ? (
                <div className="mt-1 space-y-2 rounded-xl bg-secondary/60 p-3 text-sm">
                  {exposureLabel && <p><strong>Exposition :</strong> {exposureLabel}</p>}
                  {detail.watering?.guidance && <p><strong>Arrosage :</strong> {detail.watering.guidance}</p>}
                  {detail.soil?.guidance && <p><strong>Sol / substrat :</strong> {detail.soil.guidance}</p>}
                  {detail.climate_notes?.hardiness && <p><strong>Rusticité :</strong> {detail.climate_notes.hardiness}</p>}
                  {detail.seasonal_care?.seasonal_advice && <p><strong>Conseils saisonniers :</strong> {detail.seasonal_care.seasonal_advice}</p>}
                  {detail.seasonal_care?.pruning && <p><strong>Taille :</strong> {detail.seasonal_care.pruning}</p>}
                  {detail.toxicity?.pets ? <p><strong>Animaux :</strong> {detail.toxicity.pets}</p> : <p><strong>Précaution :</strong> toxicité non documentée pour cette espèce ; ne pas la considérer comme sans danger pour les animaux ou les enfants.</p>}
                </div>
              ) : (
                <p className="flex items-center gap-2 rounded-xl bg-secondary/50 p-3 text-xs text-muted-foreground">
                  <LockKeyhole className="size-4 shrink-0" /> Conseils détaillés et sources disponibles avec un accès Premium actif.
                </p>
              )}
              {detail?.sources?.length ? <p className="text-xs text-muted-foreground">Source{detail.sources.length > 1 ? "s" : ""} : {detail.sources.map((source, i) => <a key={source.url ?? i} href={source.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">{source.title}</a>).reduce((prev, curr) => <>{prev} · {curr}</>)}</p> : null}
              <Button asChild size="sm" variant="outline" className="mt-auto self-start">
                <Link to="/plantes" search={{ depuis: s.id }}><Plus /> Ajouter à mes plantes</Link>
              </Button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
