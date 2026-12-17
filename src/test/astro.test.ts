import { describe, expect, it } from "vitest";
import { currentSeason, moonPhase, nextSainteCatherine, yearMarkers } from "@/lib/astro";

describe("Calendrier naturel", () => {
  it("présente les quatre repères astronomiques dans l'ordre", () => {
    const markers = yearMarkers(2027, "nord");
    expect(markers).toHaveLength(4);
    expect(markers.map((m) => m.season)).toEqual(["printemps", "ete", "automne", "hiver"]);
    expect(markers[0]!.date.getTime()).toBeLessThan(markers[1]!.date.getTime());
    expect(markers[1]!.date.getTime()).toBeLessThan(markers[2]!.date.getTime());
    expect(markers[2]!.date.getTime()).toBeLessThan(markers[3]!.date.getTime());
  });

  it("inverse les saisons pour l'hémisphère sud", () => {
    const north = currentSeason(new Date("2026-12-25T12:00:00Z"), "nord");
    const south = currentSeason(new Date("2026-12-25T12:00:00Z"), "sud");
    expect(north.season).toBe("hiver");
    expect(south.season).toBe("ete");
  });

  it("retourne le 25 novembre à venir sans sauter l'année le jour même", () => {
    expect(nextSainteCatherine(new Date("2026-11-25T12:00:00")).getFullYear()).toBe(2026);
    expect(nextSainteCatherine(new Date("2026-11-26T12:00:00")).getFullYear()).toBe(2027);
  });

  it("calcule une phase lunaire et une illumination bornée", () => {
    const phase = moonPhase(new Date("2026-12-17T12:00:00Z"));
    expect(phase.name).toBeTruthy();
    expect(phase.illumination).toBeGreaterThanOrEqual(0);
    expect(phase.illumination).toBeLessThanOrEqual(1);
    expect(phase.age).toBeGreaterThanOrEqual(0);
    expect(phase.age).toBeLessThan(29.531);
  });
});
