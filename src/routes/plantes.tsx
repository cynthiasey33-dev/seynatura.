import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Compass, Droplets, MapPin, Pencil, Plus, Sprout, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Empty, PageHeader, fieldClass, fmtDay } from "@/components/common";
import { PlantForm, blankPlant } from "@/components/PlantForm";
import { ConfirmDelete } from "@/components/ConfirmDelete";
import { actions, safeWrite, todayStr, useAppData, useHydrated, type PlantInput } from "@/lib/storage";
import { daysUntilWatering, wateringLabel } from "@/lib/care";
import { CATEGORIES, categoryLabel, exposureLabel, type Plant } from "@/lib/types";
import { LIBRARY } from "@/lib/library";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/plantes")({
  validateSearch: (s: Record<string, unknown>): { depuis?: string } =>
    typeof s["depuis"] === "string" ? { depuis: s["depuis"] } : {},
  head: () => pageHead("Mes plantes", "Ajoutez, modifiez et suivez l'entretien de vos plantes."),
  component: Plantes,
});

function Plantes() {
  const data = useAppData();
  const hydrated = useHydrated();
  const { depuis } = Route.useSearch();
  const navigate = useNavigate();
  const [editing, setEditing] = useState<{ plant?: Plant; initial?: PlantInput; key: number } | null>(null);
  const [cat, setCat] = useState("toutes");
  const [q, setQ] = useState("");
  const [mapPlantId, setMapPlantId] = useState("");
  const [taskPlantId, setTaskPlantId] = useState<string | null>(null);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDue, setTaskDue] = useState("");

  useEffect(() => {
    if (!depuis) return;
    const sheet = LIBRARY.find((s) => s.id === depuis);
    if (sheet) setEditing({ initial: { ...blankPlant(), name: sheet.commonName, species: sheet.latinName, category: sheet.category }, key: Date.now() });
    void navigate({ to: "/plantes", search: {}, replace: true });
  }, [depuis, navigate]);

  const today = hydrated ? todayStr() : "";
  const list = data.plants.filter(
    (p) => (cat === "toutes" || p.category === cat) && `${p.name} ${p.species} ${p.variety} ${p.location}`.toLowerCase().includes(q.toLowerCase()),
  );
  const mapPlant = data.plants.find((plant) => plant.id === mapPlantId) ?? data.plants[0];
  const textureAdvice = {
    inconnu: "Renseignez la texture observée ou demandez une analyse de terre pour affiner les conseils.",
    argileux: "Le sol argileux retient l'eau et les éléments nutritifs. Évitez de le travailler lorsqu'il est détrempé ; apportez régulièrement du compost mûr et surveillez le drainage.",
    limoneux: "Le sol limoneux est souvent fertile et facile à travailler. Préservez sa structure avec du paillage et des apports réguliers de matière organique.",
    sableux: "Le sol sableux se réchauffe vite mais sèche rapidement. Apportez du compost, paillez et surveillez plus souvent l'humidité en période chaude.",
    calcaire: "Le sol calcaire peut bloquer le fer pour les plantes acidophiles. Choisissez des espèces adaptées et surveillez les signes de chlorose."
  }[data.settings.soilTexture ?? "inconnu"];
  const drainageAdvice = {
    inconnu: "Observez la vitesse d'infiltration après une pluie ou un arrosage.",
    bon: "Le drainage semble satisfaisant ; adaptez l'arrosage à chaque plante.",
    moyen: "Surveillez les zones qui restent humides et évitez les arrosages systématiques.",
    lent: "L'eau s'évacue lentement : privilégiez les plantations sur butte ou en bac dans les zones engorgées."
  }[data.settings.soilDrainage ?? "inconnu"];
  const phAdvice = {
    inconnu: "Le pH ne se devine pas avec fiabilité : utilisez un kit de mesure ou une analyse de terre.",
    acide: "Un sol acide convient à certaines plantes (bruyères, azalées, myrtilliers) mais pas à toutes.",
    neutre: "Un pH proche de la neutralité convient à de nombreuses plantes de jardin.",
    calcaire: "Un pH élevé convient aux plantes calcicoles ; certaines plantes acidophiles peuvent présenter une chlorose."
  }[data.settings.soilPh ?? "inconnu"];

  return (
    <>
      <PageHeader
        title="Mes plantes"
        subtitle={`${data.plants.length} plante${data.plants.length > 1 ? "s" : ""}`}
        action={<Button onClick={() => setEditing({ key: Date.now() })}><Plus /> Ajouter</Button>}
      />
      <div className="mb-5 grid gap-2 sm:grid-cols-[minmax(0,1fr)_14rem]">
        <input className={fieldClass} placeholder="Rechercher une plante" aria-label="Rechercher une plante" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className={fieldClass} aria-label="Filtrer par catégorie" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="toutes">Toutes les catégories</option>
          {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </div>

      <section className="mb-6 space-y-4 rounded-2xl border bg-card p-4 shadow-soft sm:p-5">
        <div className="flex items-center gap-2">
          <Compass className="size-5 text-primary" />
          <div>
            <h2 className="text-xl font-semibold text-primary">Plan de mon jardin</h2>
            <p className="text-xs text-muted-foreground">Placez manuellement vos plantes sur le plan.</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <label className="flex-1 text-sm font-medium">
            Plante à positionner
            <select className={`${fieldClass} mt-1`} value={mapPlant?.id ?? ""} onChange={(e) => setMapPlantId(e.target.value)} disabled={data.plants.length === 0}>
              {data.plants.length === 0 ? <option value="">Ajoutez d'abord une plante</option> : data.plants.map((plant) => <option key={plant.id} value={plant.id}>{plant.name}</option>)}
            </select>
          </label>
          {mapPlant?.mapX != null && mapPlant?.mapY != null && (
            <Button type="button" size="sm" variant="outline" onClick={() => safeWrite(() => actions.updatePlant(mapPlant.id, { mapX: null, mapY: null }), (m) => toast.error(m))}>
              Retirer du plan
            </Button>
          )}
        </div>
        <div className="relative mx-auto w-full max-w-3xl pt-5">
          <span className="absolute left-1/2 top-0 -translate-x-1/2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Nord</span>
          <span className="absolute right-0 top-1/2 -translate-y-1/2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Est</span>
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Sud</span>
          <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Ouest</span>
          <button
            type="button"
            disabled={!mapPlant}
            aria-label="Plan du jardin : touchez l'endroit où placer la plante sélectionnée"
            onClick={(event) => {
              if (!mapPlant) return;
              const rect = event.currentTarget.getBoundingClientRect();
              const mapX = Math.round(Math.max(3, Math.min(97, ((event.clientX - rect.left) / rect.width) * 100)));
              const mapY = Math.round(Math.max(5, Math.min(95, ((event.clientY - rect.top) / rect.height) * 100)));
              if (safeWrite(() => actions.updatePlant(mapPlant.id, { mapX, mapY }), (m) => toast.error(m))) {
                toast.success(`${mapPlant.name} positionnée sur le plan`);
              }
            }}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border-2 border-primary/20 bg-[#f3f0e5] text-left shadow-inner disabled:cursor-not-allowed"
            style={{ backgroundImage: "linear-gradient(to right, rgba(32,61,45,.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(32,61,45,.09) 1px, transparent 1px)", backgroundSize: "20% 20%" }}
          >
            {data.plants.filter((plant) => plant.mapX != null && plant.mapY != null).map((plant) => (
              <span key={plant.id} className="pointer-events-none absolute z-10 inline-flex max-w-[42%] -translate-x-1/2 -translate-y-1/2 items-center gap-1 truncate rounded-full bg-forest px-2 py-1 text-[10px] font-medium text-white shadow sm:text-xs" style={{ left: `${plant.mapX}%`, top: `${plant.mapY}%` }}>
                <MapPin className="size-3 shrink-0" /> <span className="truncate">{plant.name}</span>
              </span>
            ))}
            {data.plants.filter((plant) => plant.mapX != null && plant.mapY != null).length === 0 && (
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center px-8 text-center text-sm text-muted-foreground">
                {mapPlant ? "Touchez le plan pour placer la plante sélectionnée." : "Ajoutez une plante pour commencer votre plan."}
              </span>
            )}
          </button>
        </div>
        <p className="text-xs text-muted-foreground">Le plan est schématique : Nord en haut, Sud en bas. Sélectionnez une plante puis touchez son emplacement pour la déplacer.</p>
      </section>

      <section className="mb-6 space-y-4 rounded-2xl border bg-card p-4 shadow-soft sm:p-5">
        <div>
          <h2 className="text-xl font-semibold text-primary">Diagnostic simple de mon sol</h2>
          <p className="text-xs text-muted-foreground">Un premier repère à partir de vos observations, pas une analyse de laboratoire.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="text-sm font-medium">Texture
            <select className={`${fieldClass} mt-1`} value={data.settings.soilTexture ?? "inconnu"} onChange={(e) => safeWrite(() => actions.updateSettings({ soilTexture: e.target.value as NonNullable<typeof data.settings.soilTexture> }), (m) => toast.error(m))}>
              <option value="inconnu">À déterminer</option><option value="argileux">Argileux</option><option value="limoneux">Limoneux</option><option value="sableux">Sableux</option><option value="calcaire">Calcaire</option>
            </select>
          </label>
          <label className="text-sm font-medium">Drainage
            <select className={`${fieldClass} mt-1`} value={data.settings.soilDrainage ?? "inconnu"} onChange={(e) => safeWrite(() => actions.updateSettings({ soilDrainage: e.target.value as NonNullable<typeof data.settings.soilDrainage> }), (m) => toast.error(m))}>
              <option value="inconnu">À observer</option><option value="bon">Bon</option><option value="moyen">Moyen</option><option value="lent">Lent</option>
            </select>
          </label>
          <label className="text-sm font-medium">pH du sol
            <select className={`${fieldClass} mt-1`} value={data.settings.soilPh ?? "inconnu"} onChange={(e) => safeWrite(() => actions.updateSettings({ soilPh: e.target.value as NonNullable<typeof data.settings.soilPh> }), (m) => toast.error(m))}>
              <option value="inconnu">Non mesuré</option><option value="acide">Acide</option><option value="neutre">Neutre</option><option value="calcaire">Calcaire / alcalin</option>
            </select>
          </label>
        </div>
        <div className="space-y-2 rounded-xl bg-secondary/60 p-3 text-sm">
          <p><strong>Texture :</strong> {textureAdvice}</p>
          <p><strong>Drainage :</strong> {drainageAdvice}</p>
          <p><strong>pH :</strong> {phAdvice}</p>
        </div>
        <p className="text-xs text-muted-foreground">Pour connaître précisément la texture et le pH, faites un test de terre. Ne corrigez pas le pH sans mesure fiable.</p>
      </section>

      {hydrated && list.length === 0 && (
        <Empty>{data.plants.length === 0 ? "Aucune plante pour l'instant. Ajoutez la première !" : "Aucune plante ne correspond."}</Empty>
      )}

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => {
          const days = daysUntilWatering(p, today);
          return (
            <li key={p.id} className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-soft">
              {p.photo ? (
                <img src={p.photo} alt={p.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center bg-secondary"><Sprout className="size-10 text-primary/40" aria-hidden /></div>
              )}
              <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="min-w-0">
                  <h2 className="truncate text-2xl font-semibold text-primary">{p.name}</h2>
                  {(p.species || p.variety) && <p className="truncate text-sm italic text-muted-foreground">{[p.species, p.variety].filter(Boolean).join(" · ")}</p>}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="secondary">{categoryLabel(p.category)}</Badge>
                  <Badge variant="outline">{p.culture === "pot" ? "En pot" : "Pleine terre"}</Badge>
                  <Badge variant="outline">{exposureLabel(p.exposure)}</Badge>
                </div>
                <dl className="space-y-0.5 text-sm text-muted-foreground">
                  {p.location && <div><dt className="inline">Emplacement : </dt><dd className="inline">{p.location}</dd></div>}
                  {p.acquiredAt && <div><dt className="inline">Acquise le </dt><dd className="inline">{fmtDay(p.acquiredAt)}</dd></div>}
                  <div><dt className="inline">Arrosage : </dt><dd className={`inline ${days !== null && days <= 0 ? "font-medium text-destructive" : ""}`}>{wateringLabel(days)}</dd></div>
                </dl>
                {p.careNotes && <p className="text-sm"><span className="font-medium">Entretien : </span>{p.careNotes}</p>}
                {p.notes && <p className="line-clamp-3 text-sm text-muted-foreground">{p.notes}</p>}
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  <Button size="sm" variant="outline" onClick={() => { setTaskPlantId(p.id); setTaskTitle(""); setTaskDue(""); }}>
                    Ajouter un rappel
                  </Button>
                  {p.wateringIntervalDays && (
                    <Button size="sm" variant="outline" onClick={() => safeWrite(() => actions.waterPlant(p.id), (m) => toast.error(m)) && toast.success(`${p.name} arrosée`)}>
                      <Droplets /> Arrosé
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" onClick={() => setEditing({ plant: p, key: Date.now() })} aria-label={`Modifier ${p.name}`}><Pencil /></Button>
                  <ConfirmDelete
                    title={`Supprimer « ${p.name} » ?`}
                    description="La plante et ses tâches seront supprimées. Les observations du journal sont conservées."
                    onConfirm={() => { actions.deletePlant(p.id); toast.success("Plante supprimée"); }}
                    trigger={<Button size="sm" variant="ghost" aria-label={`Supprimer ${p.name}`}><Trash2 /></Button>}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {taskPlantId && (
        <Dialog open onOpenChange={(open) => !open && setTaskPlantId(null)}>
          <DialogContent>
            <DialogHeader><DialogTitle>Ajouter un rappel pour {data.plants.find((plant) => plant.id === taskPlantId)?.name ?? "cette plante"}</DialogTitle></DialogHeader>
            <form className="flex flex-col gap-3" onSubmit={(event) => {
              event.preventDefault();
              if (!taskTitle.trim()) return;
              if (safeWrite(() => actions.addTask(taskTitle.trim(), taskDue || null, taskPlantId), (m) => toast.error(m))) {
                toast.success("Rappel ajouté au calendrier");
                setTaskPlantId(null);
              }
            }}>
              <label className="text-sm font-medium">Intervention
                <input className={`${fieldClass} mt-1`} value={taskTitle} onChange={(event) => setTaskTitle(event.target.value)} placeholder="Ex. Engrais, taille, rempotage…" required />
              </label>
              <label className="text-sm font-medium">Date prévue
                <input type="date" className={`${fieldClass} mt-1`} value={taskDue} onChange={(event) => setTaskDue(event.target.value)} />
              </label>
              <Button type="submit">Enregistrer le rappel</Button>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {editing && (
        <PlantForm key={editing.key} open onOpenChange={(o) => !o && setEditing(null)} {...(editing.plant ? { plant: editing.plant } : {})} {...(editing.initial ? { initial: editing.initial } : {})} />
      )}
    </>
  );
}