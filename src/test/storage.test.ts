import { beforeEach, describe, expect, it } from "vitest";
import { actions, exportJson, parseBackup, useAppData } from "@/lib/storage";
import type { PlantInput } from "@/lib/storage";

const plantInput: PlantInput = {
  name: "Citronnier", species: "Citrus limon", variety: "Meyer",
  category: "agrumes", location: "Terrasse sud", culture: "pot",
  exposure: "plein-soleil", acquiredAt: "2026-03-15", notes: "À protéger du gel",
  careNotes: "Engrais agrumes au printemps", wateringIntervalDays: 7,
  lastWateredAt: "2026-12-10", photo: null,
};

describe("Données personnelles locales", () => {
  beforeEach(() => {
    window.localStorage.clear();
    actions.reset();
  });

  it("ajoute, modifie et supprime une plante", () => {
    const plant = actions.addPlant(plantInput);
    expect(parseBackup(exportJson()).plants[0]?.name).toBe("Citronnier");

    actions.updatePlant(plant.id, { location: "Véranda" });
    expect(parseBackup(exportJson()).plants[0]?.location).toBe("Véranda");

    actions.deletePlant(plant.id);
    expect(parseBackup(exportJson()).plants).toHaveLength(0);
  });

  it("exporte puis réimporte une sauvegarde complète", () => {
    actions.addPlant(plantInput);
    actions.addTask("Rempoter le citronnier", "2027-03-01");
    const backup = exportJson();

    actions.reset();
    expect(parseBackup(exportJson()).plants).toHaveLength(0);

    actions.replaceAll(parseBackup(backup));
    const restored = parseBackup(exportJson());
    expect(restored.plants).toHaveLength(1);
    expect(restored.tasks).toHaveLength(1);
    expect(restored.settings.hemisphere).toBe("nord");
  });

  it("rejette un fichier qui n'est pas une sauvegarde Seynatura", () => {
    expect(() => parseBackup("{")).toThrow("JSON valide");
    expect(() => parseBackup(JSON.stringify({ plants: [] }))).toThrow("sauvegarde Seynatura");
  });

  it("supprime les tâches liées à une plante et conserve ses observations sans lien", () => {
    const plant = actions.addPlant(plantInput);
    actions.addTask("Arroser", null, plant.id);
    actions.addJournal({
      date: "2026-12-17", title: "Premières fleurs",
      notes: "Belle floraison", plantId: plant.id, photo: null,
    });

    actions.deletePlant(plant.id);
    const restored = parseBackup(exportJson());
    expect(restored.tasks).toHaveLength(0);
    expect(restored.journal).toHaveLength(1);
    expect(restored.journal[0]?.plantId).toBeNull();
  });
});
