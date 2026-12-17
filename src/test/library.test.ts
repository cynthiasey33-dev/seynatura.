import { describe, expect, it } from "vitest";
import { LIBRARY, LIBRARY_CAPACITY, searchLibrary } from "@/lib/library";

describe("Bibliothèque botanique", () => {
  it("contient 200 entrées réparties dans les quatre catégories prévues", () => {
    expect(LIBRARY).toHaveLength(LIBRARY_CAPACITY);
    expect(LIBRARY.filter((plant) => plant.category === "interieur")).toHaveLength(80);
    expect(LIBRARY.filter((plant) => plant.category === "agrumes")).toHaveLength(40);
    expect(LIBRARY.filter((plant) => plant.category === "aromatiques")).toHaveLength(40);
    expect(LIBRARY.filter((plant) => plant.category === "rosiers")).toHaveLength(40);
  });

  it("utilise un identifiant unique pour chaque entrée", () => {
    expect(new Set(LIBRARY.map((plant) => plant.id)).size).toBe(LIBRARY.length);
  });

  it("identifie correctement les 180 fiches documentées et les 20 fiches à compléter", () => {
    expect(LIBRARY.filter((plant) => plant.status === "verifiee")).toHaveLength(180);
    expect(LIBRARY.filter((plant) => plant.status === "a_verifier")).toHaveLength(20);
    expect(LIBRARY.filter((plant) => plant.status === "demo")).toHaveLength(0);
  });

  it("associe des conseils et des sources aux fiches vérifiées", () => {
    const verified = LIBRARY.filter((plant) => plant.status === "verifiee");
    expect(verified.every((plant) => Boolean(plant.care) && plant.sources.length > 0)).toBe(true);
  });

  it("recherche les noms sans tenir compte des accents ni de la casse", () => {
    expect(searchLibrary("citron", "agrumes").length).toBeGreaterThan(0);
    expect(searchLibrary("MONSTERA", "toutes").length).toBeGreaterThan(0);
  });
});
