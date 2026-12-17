import { describe, expect, it } from "vitest";
import { daysUntilWatering, plantsToWater, wateringLabel } from "@/lib/care";
import type { Plant } from "@/lib/types";

const plant = (overrides: Partial<Plant> = {}): Plant => ({
  id: "p1", name: "Citronnier", species: "Citrus limon", variety: "",
  category: "agrumes", location: "Terrasse sud", culture: "pot",
  exposure: "plein-soleil", acquiredAt: "", notes: "", careNotes: "",
  wateringIntervalDays: 7, lastWateredAt: "2026-12-10", photo: null,
  createdAt: "2026-12-01T10:00:00.000Z", updatedAt: "2026-12-01T10:00:00.000Z",
  ...overrides,
});

describe("Rappels d'arrosage", () => {
  it("calcule le prochain arrosage à partir du dernier arrosage", () => {
    expect(daysUntilWatering(plant(), "2026-12-17")).toBe(0);
    expect(daysUntilWatering(plant(), "2026-12-18")).toBe(-1);
    expect(daysUntilWatering(plant(), "2026-12-16")).toBe(1);
  });

  it("signale immédiatement une plante sans date de dernier arrosage", () => {
    expect(daysUntilWatering(plant({ lastWateredAt: null }), "2026-12-17")).toBe(0);
  });

  it("ignore les plantes sans intervalle défini", () => {
    expect(daysUntilWatering(plant({ wateringIntervalDays: null }), "2026-12-17")).toBeNull();
  });

  it("liste uniquement les plantes à arroser et les trie par retard", () => {
    const late = plant({ id: "late", lastWateredAt: "2026-12-01" });
    const due = plant({ id: "due", lastWateredAt: "2026-12-10" });
    const future = plant({ id: "future", lastWateredAt: "2026-12-15" });
    expect(plantsToWater([future, due, late], "2026-12-17").map((x) => x.plant.id)).toEqual(["late", "due"]);
  });

  it("affiche des libellés lisibles", () => {
    expect(wateringLabel(-3)).toBe("En retard de 3 j");
    expect(wateringLabel(0)).toBe("À arroser aujourd'hui");
    expect(wateringLabel(1)).toBe("Demain");
    expect(wateringLabel(null)).toBe("Pas de rythme défini");
  });
});
