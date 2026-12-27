import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Check, RotateCcw } from "lucide-react";
import { ChevronLeft, ChevronRight, Droplets, Moon, Sun } from "lucide-react";
import { PageHeader, Panel } from "@/components/common";
import { SEASON_LABEL, currentSeason, fmtDate, fmtDateTime, moonPhase, nextSainteCatherine, yearMarkers } from "@/lib/astro";
import { actions, safeWrite, useAppData, useHydrated, todayStr } from "@/lib/storage";

export const Route = createFileRoute("/calendrier")({
  head: () => ({ meta: [{ title: "Calendrier — Seynatura" }, { name: "description", content: "Calendrier mensuel du jardin, rappels, saisons, équinoxes, solstices et phases lunaires." }] }),
  component: CalendarPage,
});

const dateKey = (date: Date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};
const fromKey = (value: string) => {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y ?? 2000, (m ?? 1) - 1, d ?? 1);
};
const DAY = 86_400_000;

function CalendarPage() {
  const hydrated = useHydrated();
  const data = useAppData();
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState(() => todayStr());

  if (!hydrated) return <PageHeader title="Calendrier" />;

  const now = new Date();
  const today = todayStr();
  const y = month.getFullYear();
  const m = month.getMonth();
  const monthStart = new Date(y, m, 1);
  const offset = (monthStart.getDay() + 6) % 7;
  const days = Array.from({ length: 42 }, (_, i) => new Date(y, m, i - offset + 1));
  const selected = fromKey(selectedDate);
  const tasksOn = data.tasks.filter((task) => task.dueDate === selectedDate && !task.done);
  const completedOn = data.tasks.filter((task) => task.dueDate === selectedDate && task.done);
  const wateringOn = data.plants.filter((plant) => {
    if (!plant.wateringIntervalDays) return false;
    if (!plant.lastWateredAt) return selectedDate === today;
    const last = fromKey(plant.lastWateredAt);
    const elapsed = Math.round((selected.getTime() - last.getTime()) / DAY);
    return elapsed >= plant.wateringIntervalDays && (selectedDate === today || elapsed % plant.wateringIntervalDays === 0);
  });
  const cur = currentSeason(now, data.settings.hemisphere);
  const markers = [...yearMarkers(now.getFullYear(), data.settings.hemisphere), ...yearMarkers(now.getFullYear() + 1, data.settings.hemisphere)].filter((marker) => marker.date >= now).slice(0, 4);
  const moon = moonPhase(selected);
  const moonAdvice = moon.name === "Nouvelle lune"
    ? "Tradition : période de repos ; préparez le sol et planifiez les semis."
    : moon.name === "Pleine lune"
      ? "Tradition : observez le jardin et privilégiez la récolte des plantes à maturité."
      : moon.waxing
        ? "Tradition : période dite favorable aux semis et aux cultures qui développent leurs parties aériennes."
        : "Tradition : période dite favorable aux plantations de racines, à la taille et à l’entretien.";
  const stc = nextSainteCatherine(now);

  const monthLabel = month.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  const weekdayLabels = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

  return (
    <>
      <PageHeader title="Calendrier" subtitle={`Hémisphère ${data.settings.hemisphere} · modifiable dans le Profil`} />
      <Panel title="Mon calendrier du jardin">
        <div className="mb-4 flex items-center justify-between gap-3">
          <button type="button" className="rounded-lg border p-2 hover:bg-muted" aria-label="Mois précédent" onClick={() => { const nextMonth = new Date(y, m - 1, 1); setMonth(nextMonth); setSelectedDate(dateKey(nextMonth)); }}><ChevronLeft className="size-5" /></button>
          <div className="flex flex-col items-center gap-1">
            <h2 className="text-xl font-semibold capitalize text-primary">{monthLabel}</h2>
            <button type="button" className="text-xs font-medium text-primary underline-offset-4 hover:underline" onClick={() => { const current = new Date(); setMonth(new Date(current.getFullYear(), current.getMonth(), 1)); setSelectedDate(todayStr()); }}>Revenir à aujourd’hui</button>
          </div>
          <button type="button" className="rounded-lg border p-2 hover:bg-muted" aria-label="Mois suivant" onClick={() => { const nextMonth = new Date(y, m + 1, 1); setMonth(nextMonth); setSelectedDate(dateKey(nextMonth)); }}><ChevronRight className="size-5" /></button>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {weekdayLabels.map((label) => <div key={label} className="py-2 text-center text-xs font-semibold text-muted-foreground">{label}</div>)}
          {days.map((day) => {
            const key = dateKey(day);
            const inMonth = day.getMonth() === m;
            const taskCount = data.tasks.filter((task) => task.dueDate === key && !task.done).length;
            const waterCount = data.plants.filter((plant) => {
              if (!plant.wateringIntervalDays) return false;
              if (!plant.lastWateredAt) return key === today;
              const elapsed = Math.round((day.getTime() - fromKey(plant.lastWateredAt).getTime()) / DAY);
              return elapsed >= plant.wateringIntervalDays && (key === today || elapsed % plant.wateringIntervalDays === 0);
            }).length;
            const active = key === selectedDate;
            const lunarDay = moonPhase(day);
            const lunarIcon = lunarDay.name === "Nouvelle lune" ? "●" : lunarDay.name === "Pleine lune" ? "○" : lunarDay.waxing ? "◐" : "◑";
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                aria-label={`${day.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}, ${taskCount} tâche(s), ${waterCount} rappel(s) d'arrosage`}
                onClick={() => { setSelectedDate(key); if (!inMonth) setMonth(new Date(day.getFullYear(), day.getMonth(), 1)); }}
                className={`min-h-16 rounded-lg border p-1 text-left transition-colors sm:min-h-20 sm:p-2 ${active ? "border-primary bg-primary/10 ring-1 ring-primary" : "border-transparent hover:border-border hover:bg-muted"} ${inMonth ? "text-foreground" : "text-muted-foreground/50"} ${key === today ? "font-bold" : ""}`}
              >
                <span className="flex items-center justify-between gap-1 text-sm"><span>{day.getDate()}</span><span className="text-[10px] text-muted-foreground" title={`${lunarDay.name} · ${Math.round(lunarDay.illumination * 100)} % éclairée`}>{lunarIcon}</span></span>
                {(taskCount > 0 || waterCount > 0) && (
                  <span className="mt-1 flex flex-wrap gap-1 text-[10px] leading-tight">
                    {taskCount > 0 && <span className="rounded bg-secondary px-1 py-0.5">• {taskCount} tâche{taskCount > 1 ? "s" : ""}</span>}
                    {waterCount > 0 && <span className="rounded bg-secondary px-1 py-0.5">💧 {waterCount}</span>}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
          <span>• Tâches prévues</span>
          <span>💧 Arrosages à vérifier</span>
          <span>Contour vert : jour sélectionné</span>
        </div>
      </Panel>

      <Panel title={selected.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}>
        {tasksOn.length === 0 && wateringOn.length === 0 && completedOn.length === 0 ? (
          <p className="text-sm text-muted-foreground">Aucun rappel prévu ce jour.</p>
        ) : (
          <div className="space-y-3">
            {tasksOn.map((task) => {
              const linkedPlant = data.plants.find((plant) => plant.id === task.plantId);
              return <div key={task.id} className="flex items-center gap-2 text-sm">
                <span className="mt-0.5 size-2 shrink-0 rounded-full bg-primary" />
                <div className="min-w-0 flex-1"><strong>{task.title}</strong>{linkedPlant && <p className="text-xs text-muted-foreground">Pour {linkedPlant.name}</p>}</div>
                <button type="button" className="inline-flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-medium hover:bg-muted" aria-label={`Marquer ${task.title} comme terminée`} onClick={() => { if (safeWrite(() => actions.toggleTask(task.id), (message) => toast.error(message))) toast.success("Tâche terminée"); }}><Check className="size-4" /> Terminer</button>
              </div>;
            })}
            {wateringOn.map((plant) => <div key={plant.id} className="flex items-start gap-2 text-sm"><Droplets className="mt-0.5 size-4 text-primary" /><div><strong>Vérifier l'arrosage : {plant.name}</strong><p className="text-xs text-muted-foreground">Vérifiez l'humidité du terreau avant d'arroser, surtout en pot.</p></div></div>)}
            {completedOn.map((task) => <div key={task.id} className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="min-w-0 flex-1 line-through">Terminé : {task.title}</span>
              <button type="button" className="inline-flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-medium hover:bg-muted" aria-label={`Rétablir ${task.title}`} onClick={() => { if (safeWrite(() => actions.toggleTask(task.id), (message) => toast.error(message))) toast.success("Tâche réactivée"); }}><RotateCcw className="size-4" /> Rétablir</button>
            </div>)}
          </div>
        )}
        <p className="mt-4 flex items-center gap-2 border-t pt-3 text-sm text-muted-foreground"><Moon className="size-4" /> {moon.name} · {Math.round(moon.illumination * 100)} % éclairée · lune {moon.waxing ? "croissante" : "décroissante"} <span className="text-xs">(tradition)</span></p>
      </Panel>

      <div className="grid gap-4 md:grid-cols-2">
        <Panel title={`Saison : ${SEASON_LABEL[cur.season]}`}>
          <p className="text-sm text-muted-foreground">Débutée le {fmtDate(cur.start)}.</p>
          <p className="mt-2 text-sm">Prochain repère : <strong>{cur.next.label}</strong>, le {fmtDateTime(cur.next.date)}.</p>
        </Panel>
        <Panel title="Sainte-Catherine">
          <p className="text-sm">Le {fmtDate(stc)}.</p>
          <p className="mt-2 text-sm text-muted-foreground">Tradition populaire : « À la Sainte-Catherine, tout bois prend racine », période réputée favorable aux plantations d'arbres et arbustes.</p>
        </Panel>
        <Panel title="Prochains équinoxes et solstices" className="md:col-span-2">
          <ul className="divide-y">
            {markers.map((marker) => (
              <li key={marker.date.toISOString()} className="flex items-center gap-3 py-2 text-sm">
                <Sun className="size-4 shrink-0 text-accent" aria-hidden />
                <span className="min-w-0 flex-1 font-medium">{marker.label}</span>
                <span className="text-muted-foreground">{fmtDateTime(marker.date)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">Calcul astronomique (Meeus), précision de quelques minutes, heure locale.</p>
        </Panel>
        <Panel title="Calendrier lunaire" className="md:col-span-2">
            <p className="text-sm">Phase du jour sélectionné : {moon.name} · {Math.round(moon.illumination * 100)} % éclairée.</p>
            <p className="mt-2 text-sm text-muted-foreground">{moonAdvice}</p>
            <p className="mt-2 text-xs text-muted-foreground">Phase approximative (± 1 jour). Le jardinage selon la Lune relève de la tradition ; ses effets ne sont pas démontrés scientifiquement.</p>
        </Panel>
      </div>
    </>
  );
}
