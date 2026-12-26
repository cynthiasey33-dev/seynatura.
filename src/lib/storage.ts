import { useSyncExternalStore } from "react";
import { z } from "zod";
import type { AppData, JournalEntry, Plant, Settings, Task } from "./types";

const KEY = "seynatura:v1";
const BACKUP_KEY = "seynatura:v1:backup";

export const DEFAULT_SETTINGS: Settings = {
  displayName: "",
  hemisphere: "nord",
  region: "",
  gardenType: "",
  showLunar: true,
  soilTexture: "inconnu",
  soilDrainage: "inconnu",
  soilPh: "inconnu",
};

export const emptyData = (): AppData => ({
  version: 1,
  plants: [],
  journal: [],
  tasks: [],
  settings: { ...DEFAULT_SETTINGS },
  deleted: { plants: [], journal: [], tasks: [] },
});

const SERVER_SNAPSHOT = emptyData();

const plantSchema = z.object({
  id: z.string(),
  name: z.string(),
  species: z.string().default(""),
  variety: z.string().default(""),
  category: z.enum(["interieur", "agrumes", "aromatiques", "rosiers", "autre"]),
  location: z.string().default(""),
  culture: z.enum(["pot", "pleine-terre"]),
  exposure: z.enum(["plein-soleil", "mi-ombre", "ombre", "lumiere-indirecte"]),
  acquiredAt: z.string().default(""),
  notes: z.string().default(""),
  careNotes: z.string().default(""),
  wateringIntervalDays: z.number().int().positive().nullable().default(null),
  lastWateredAt: z.string().nullable().default(null),
  photo: z.string().nullable().default(null),
  mapX: z.number().min(0).max(100).nullable().default(null),
  mapY: z.number().min(0).max(100).nullable().default(null),
  createdAt: z.string(),
  updatedAt: z.string(),
});
const journalSchema = z.object({
  id: z.string(),
  date: z.string(),
  title: z.string(),
  notes: z.string().default(""),
  plantId: z.string().nullable().default(null),
  photo: z.string().nullable().default(null),
  createdAt: z.string(),
  updatedAt: z.string().optional(),
});
const taskSchema = z.object({
  id: z.string(),
  title: z.string(),
  dueDate: z.string().nullable().default(null),
  done: z.boolean(),
  plantId: z.string().nullable().default(null),
  createdAt: z.string(),
  updatedAt: z.string().optional(),
});
const settingsSchema = z.object({
  displayName: z.string().default(""),
  hemisphere: z.enum(["nord", "sud"]).default("nord"),
  region: z.string().default(""),
  gardenType: z.string().default(""),
  showLunar: z.boolean().default(true),
  soilTexture: z.enum(["inconnu", "argileux", "limoneux", "sableux", "calcaire"]).default("inconnu"),
  soilDrainage: z.enum(["inconnu", "bon", "moyen", "lent"]).default("inconnu"),
  soilPh: z.enum(["inconnu", "acide", "neutre", "calcaire"]).default("inconnu"),
});
export const appDataSchema = z.object({
  version: z.literal(1),
  plants: z.array(plantSchema),
  journal: z.array(journalSchema),
  tasks: z.array(taskSchema),
  settings: settingsSchema,
  deleted: z.object({ plants: z.array(z.string()), journal: z.array(z.string()), tasks: z.array(z.string()) }).optional(),
});

/** Parse an exported JSON string; throws a French message on invalid content. */
export function parseBackup(text: string): AppData {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error("Le fichier n'est pas un JSON valide.");
  }
  const res = appDataSchema.safeParse(raw);
  if (!res.success) throw new Error("Ce fichier ne correspond pas à une sauvegarde Seynatura.");
  return res.data as AppData;
}

let cache: AppData | null = null;
const listeners = new Set<() => void>();

function load(): AppData {
  if (cache) return cache;
  const primary = window.localStorage.getItem(KEY);
  if (primary) {
    try {
      cache = parseBackup(primary);
      return cache;
    } catch {
      // Try the previous known-good snapshot before showing an empty garden.
    }
  }
  const backup = window.localStorage.getItem(BACKUP_KEY);
  if (backup) {
    try {
      cache = parseBackup(backup);
      // Restore the main key when possible; keep the backup untouched.
      try { window.localStorage.setItem(KEY, backup); } catch { /* read-only recovery */ }
      return cache;
    } catch {
      // Both snapshots are unusable; do not overwrite either automatically.
    }
  }
  cache = emptyData();
  return cache;
}

export class StorageFullError extends Error {}

function save(next: AppData) {
  next = { ...next, deleted: next.deleted ?? { plants: [], journal: [], tasks: [] } };
  const previous = window.localStorage.getItem(KEY);
  if (previous) {
    try {
      // Keep the last saved garden as a recovery point before replacing it.
      parseBackup(previous);
      window.localStorage.setItem(BACKUP_KEY, previous);
    } catch {
      // A damaged old snapshot must never replace a usable recovery copy.
    }
  }
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    throw new StorageFullError(
      "Espace de stockage du navigateur plein. Supprimez des photos ou exportez vos données.",
    );
  }
  cache = next;
  listeners.forEach((l) => l());
  window.dispatchEvent(new CustomEvent("seynatura:data-change"));
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === BACKUP_KEY) {
      cache = null;
      window.dispatchEvent(new CustomEvent("seynatura:data-change"));
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

export function clearLocalData(): void {
  try {
    window.localStorage.removeItem(KEY);
    window.localStorage.removeItem(BACKUP_KEY);
  } catch { /* Continue clearing the in-memory copy even if storage is unavailable. */ }
  cache = emptyData();
  listeners.forEach((listener) => listener());
  window.dispatchEvent(new CustomEvent("seynatura:data-change"));
}

export function getAppData(): AppData { return load(); }

export function useAppData(): AppData {
  return useSyncExternalStore(subscribe, load, () => SERVER_SNAPSHOT);
}

export function useHydrated(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

const uid = () => crypto.randomUUID();
const nowIso = () => new Date().toISOString();
export const todayStr = () => toDateStr(new Date());
export function toDateStr(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function update(fn: (d: AppData) => AppData) {
  save(fn(load()));
}

export type PlantInput = Omit<Plant, "id" | "createdAt" | "updatedAt">;
export type JournalInput = Omit<JournalEntry, "id" | "createdAt">;

export const actions = {
  addPlant(p: PlantInput) {
    const t = nowIso();
    const plant: Plant = { ...p, id: uid(), createdAt: t, updatedAt: t };
    update((d) => ({ ...d, plants: [plant, ...d.plants] }));
    return plant;
  },
  updatePlant(id: string, p: Partial<PlantInput>) {
    update((d) => ({
      ...d,
      plants: d.plants.map((x) => (x.id === id ? { ...x, ...p, updatedAt: nowIso() } : x)),
    }));
  },
  deletePlant(id: string) {
    update((d) => ({
      ...d,
      plants: d.plants.filter((x) => x.id !== id),
      journal: d.journal.map((j) => (j.plantId === id ? { ...j, plantId: null, updatedAt: nowIso() } : j)),
      tasks: d.tasks.filter((t) => t.plantId !== id),
      deleted: { ...(d.deleted ?? { plants: [], journal: [], tasks: [] }), plants: [...new Set([...(d.deleted?.plants ?? []), id])], tasks: [...new Set([...(d.deleted?.tasks ?? []), ...d.tasks.filter((t) => t.plantId === id).map((t) => t.id)])] },
    }));
  },
  waterPlant(id: string) {
    actions.updatePlant(id, { lastWateredAt: todayStr() });
  },
  addJournal(e: JournalInput) {
    const t = nowIso();
    const entry: JournalEntry = { ...e, id: uid(), createdAt: t, updatedAt: t };
    update((d) => ({ ...d, journal: [entry, ...d.journal] }));
  },
  updateJournal(id: string, e: Partial<JournalInput>) {
    update((d) => ({ ...d, journal: d.journal.map((x) => (x.id === id ? { ...x, ...e, updatedAt: nowIso() } : x)) }));
  },
  deleteJournal(id: string) {
    update((d) => ({ ...d, journal: d.journal.filter((x) => x.id !== id), deleted: { ...(d.deleted ?? { plants: [], journal: [], tasks: [] }), journal: [...new Set([...(d.deleted?.journal ?? []), id])] } }));
  },
  addTask(title: string, dueDate: string | null, plantId: string | null = null) {
    const t = nowIso();
    const task: Task = { id: uid(), title, dueDate, done: false, plantId, createdAt: t, updatedAt: t };
    update((d) => ({ ...d, tasks: [...d.tasks, task] }));
  },
  toggleTask(id: string) {
    update((d) => ({ ...d, tasks: d.tasks.map((t) => (t.id === id ? { ...t, done: !t.done, updatedAt: nowIso() } : t)) }));
  },
  deleteTask(id: string) {
    update((d) => ({ ...d, tasks: d.tasks.filter((t) => t.id !== id), deleted: { ...(d.deleted ?? { plants: [], journal: [], tasks: [] }), tasks: [...new Set([...(d.deleted?.tasks ?? []), id])] } }));
  },
  updateSettings(s: Partial<Settings>) {
    update((d) => ({ ...d, settings: { ...d.settings, ...s } }));
  },
  replaceAll(data: AppData) {
    save(data);
  },
  reset() {
    save(emptyData());
  },
};

export function exportJson(): string {
  return JSON.stringify(load(), null, 2);
}

/** Run a write; returns false and reports a French message when it fails. */
export function safeWrite(fn: () => void, onError: (msg: string) => void): boolean {
  try {
    fn();
    return true;
  } catch (e) {
    onError(e instanceof Error ? e.message : "Enregistrement impossible.");
    return false;
  }
}