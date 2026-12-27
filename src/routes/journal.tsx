import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Empty, Field, PageHeader, fieldClass, fmtDay } from "@/components/common";
import { PhotoInput } from "@/components/PhotoInput";
import { ConfirmDelete } from "@/components/ConfirmDelete";
import { actions, safeWrite, todayStr, useAppData, useHydrated } from "@/lib/storage";
import type { JournalEntry } from "@/lib/types";

export const Route = createFileRoute("/journal")({
  head: () => ({ meta: [{ title: "Journal — Seynatura" }, { name: "description", content: "Vos observations de jardin, datées et illustrées." }] }),
  component: JournalPage,
});

function JournalPage() {
  const hydrated = useHydrated();
  const data = useAppData();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<JournalEntry | null>(null);
  const [filter, setFilter] = useState("toutes");
  const entries = [...data.journal]
    .filter((e) => filter === "toutes" || e.plantId === filter)
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
  const plantName = (id: string | null) => data.plants.find((p) => p.id === id)?.name;
  return (
    <>
      <PageHeader title="Journal" subtitle="Observations et interventions" action={<Button onClick={() => { setEditing(null); setOpen(true); }}><Plus /> Observation</Button>} />
      {data.plants.length > 0 && (
        <select aria-label="Filtrer par plante" className={`${fieldClass} mb-4 max-w-xs`} value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="toutes">Toutes les plantes</option>
          {data.plants.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      )}
      {hydrated && entries.length === 0 && <Empty>Aucune observation pour l'instant.</Empty>}
      <ol className="space-y-4">
        {entries.map((e) => (
          <li key={e.id} className="grid gap-4 rounded-2xl border bg-card p-4 shadow-soft sm:grid-cols-[8rem_minmax(0,1fr)]">
            {e.photo && <img src={e.photo} alt={e.title} loading="lazy" className="h-32 w-full rounded-lg object-cover sm:w-32" />}
            <div className={`min-w-0 ${e.photo ? "" : "sm:col-span-2"}`}>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{fmtDay(e.date)}{plantName(e.plantId) ? ` · ${plantName(e.plantId)}` : ""}</p>
                  <h2 className="truncate text-2xl font-semibold text-primary">{e.title}</h2>
                </div>
                <div className="flex items-center gap-1">
                <Button size="icon" variant="ghost" aria-label={`Modifier ${e.title}`} onClick={() => { setEditing(e); setOpen(true); }}><Pencil /></Button>
                <ConfirmDelete title="Supprimer cette observation ?" description="Cette action est définitive." onConfirm={() => { if (safeWrite(() => actions.deleteJournal(e.id), (m) => toast.error(m))) toast.success("Observation supprimée"); }}
                  trigger={<Button size="icon" variant="ghost" aria-label={`Supprimer ${e.title}`}><Trash2 /></Button>} />
                </div>
              </div>
              {e.notes && <p className="mt-1 whitespace-pre-line text-sm">{e.notes}</p>}
            </div>
          </li>
        ))}
      </ol>
      {open && <EntryForm entry={editing} onClose={() => { setOpen(false); setEditing(null); }} />}
    </>
  );
}

function EntryForm({ onClose, entry }: { onClose: () => void; entry: JournalEntry | null }) {
  const { plants } = useAppData();
  const [date, setDate] = useState(entry?.date ?? todayStr());
  const [title, setTitle] = useState(entry?.title ?? "");
  const [notes, setNotes] = useState(entry?.notes ?? "");
  const [plantId, setPlantId] = useState(entry?.plantId ?? "");
  const [photo, setPhoto] = useState<string | null>(entry?.photo ?? null);
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader><DialogTitle>{entry ? "Modifier l’observation" : "Nouvelle observation"}</DialogTitle></DialogHeader>
        <form className="flex flex-col gap-4" onSubmit={(ev) => {
          ev.preventDefault();
          if (!title.trim()) { toast.error("Le titre est obligatoire."); return; }
          if (safeWrite(() => entry
            ? actions.updateJournal(entry.id, { date, title: title.trim(), notes, plantId: plantId || null, photo })
            : actions.addJournal({ date, title: title.trim(), notes, plantId: plantId || null, photo }), (m) => toast.error(m))) {
            toast.success(entry ? "Observation modifiée" : "Observation enregistrée"); onClose();
          }
        }}>
          <Field label="Titre *"><input className={fieldClass} value={title} onChange={(e) => setTitle(e.target.value)} required /></Field>
          <Field label="Date"><input type="date" className={fieldClass} value={date} onChange={(e) => setDate(e.target.value)} required /></Field>
          <Field label="Plante concernée">
            <select className={fieldClass} value={plantId} onChange={(e) => setPlantId(e.target.value)}>
              <option value="">Aucune / jardin en général</option>
              {plants.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </Field>
          <Field label="Notes"><Textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={4} /></Field>
          <PhotoInput value={photo} onChange={setPhoto} />
          <Button type="submit">Enregistrer</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}