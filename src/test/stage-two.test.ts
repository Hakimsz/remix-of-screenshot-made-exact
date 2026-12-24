import { describe, expect, it } from "vitest";
import {
  snbpChance,
  snbpChoiceOrder,
  snbtGapAnalysis,
  riasecResult,
  type SnbpOption,
} from "@/lib/calc";
import { appDataSchema, RIASEC_TYPES } from "@/lib/types";
import { demoData } from "@/lib/demo-data";
import { interestRecommendations, INTEREST_QUESTIONS, INTEREST_OPTIONS } from "@/lib/interest-data";

const input = {
  rapor: 90,
  pendukung: [90, 90] as [number, number],
  target: 90,
  achievement: "none" as const,
  accreditation: "B" as const,
  alumni: "belum" as const,
};

describe("simulasi SNBP tahap 2", () => {
  it("memakai rumus 50 + 6×gap rapor + 2×gap pendukung + bonus", () => {
    expect(
      snbpChance({
        ...input,
        rapor: 92,
        pendukung: [91, 93],
        achievement: "prov",
        accreditation: "A",
        alumni: "baik",
      })?.chance,
    ).toBe(80);
  });
  it("batas zona: Hijau ≥70, Aman 50–69, Waspada <50", () => {
    expect(snbpChance({ ...input, rapor: 93, pendukung: [91, 91] })?.zone).toBe("hijau");
    expect(snbpChance(input)?.zone).toBe("aman");
    expect(snbpChance({ ...input, rapor: 89 })?.zone).toBe("waspada");
  });
  it("peluang dibatasi 5–95%", () => {
    expect(snbpChance({ ...input, rapor: 100, pendukung: [100, 100] })?.chance).toBe(95);
    expect(snbpChance({ ...input, rapor: 0, pendukung: [0, 0] })?.chance).toBe(5);
  });
  it.each([
    ["none", 50],
    ["kab", 53],
    ["prov", 56],
    ["nasional", 60],
  ] as const)("prestasi %s memberi %s%%", (achievement, chance) => {
    expect(snbpChance({ ...input, achievement })?.chance).toBe(chance);
  });
  it("konteks akreditasi & alumni mengubah bonus secara transparan", () => {
    expect(snbpChance({ ...input, accreditation: "A", alumni: "baik" })?.chance).toBe(58);
    expect(snbpChance({ ...input, accreditation: "C", alumni: "buruk" })?.chance).toBe(35);
  });
  it("nilai kosong atau di luar skala tidak dihitung", () => {
    for (const rapor of [null, -1, 101, NaN, Infinity])
      expect(snbpChance({ ...input, rapor })).toBeNull();
    expect(snbpChance({ ...input, pendukung: [90, null] })).toBeNull();
    expect(snbpChance({ ...input, pendukung: [90, 101] })).toBeNull();
  });
  it("urutan pilihan mempertahankan tujuan dan memberi cadangan hijau", () => {
    const chosen: SnbpOption = {
      id: "a",
      campusId: "ui",
      label: "UI Hukum",
      estimate: 91,
      chance: 60,
      zone: "aman",
    };
    const backup: SnbpOption = { ...chosen, id: "b", estimate: 89, chance: 80, zone: "hijau" };
    expect(snbpChoiceOrder(chosen, [chosen, backup])).toEqual({
      first: chosen,
      second: backup,
      replaced: false,
    });
  });
  it("tujuan waspada diganti alternatif aman bila tersedia", () => {
    const chosen: SnbpOption = {
      id: "a",
      campusId: "ui",
      label: "UI",
      estimate: 94,
      chance: 30,
      zone: "waspada",
    };
    const reach: SnbpOption = { ...chosen, id: "b", estimate: 91, chance: 60, zone: "aman" };
    const backup: SnbpOption = { ...chosen, id: "c", estimate: 87, chance: 90, zone: "hijau" };
    expect(snbpChoiceOrder(chosen, [chosen, reach, backup])).toEqual({
      first: reach,
      second: backup,
      replaced: true,
    });
  });
});

describe("analisis SNBT", () => {
  it("gap TO terakhir 590 ke estimasi 695 adalah 105 poin", () => {
    const latest = demoData().tryouts.at(-1) ?? null;
    expect(snbtGapAnalysis(latest, 695)?.gap).toBe(105);
    expect(snbtGapAnalysis(latest, 695)?.priorities.map((s) => s.id)).toEqual(["PM", "PK", "LBE"]);
  });
  it("skor yang mencapai target tidak diberi gap negatif", () => {
    expect(snbtGapAnalysis(demoData().tryouts.at(-1) ?? null, 500)?.gap).toBe(0);
    expect(snbtGapAnalysis(null, 695)).toBeNull();
  });
});

describe("Tes Minat Jurusan", () => {
  it("10 jawaban memberi 10 poin dengan tipe dominan", () => {
    const r = riasecResult(Array(10).fill("S"));
    expect(r.top).toBe("S");
    expect(r.scores.S).toBe(10);
    expect(Object.values(r.scores).reduce((a, b) => a + b, 0)).toBe(10);
  });
  it("seri mengikuti urutan R–I–A–S–E–C", () => {
    expect(riasecResult(["I", "A"]).top).toBe("I");
  });
  it("seluruh tipe memiliki 10 opsi dan 3–5 rekomendasi jurusan valid", () => {
    expect(INTEREST_QUESTIONS).toHaveLength(10);
    for (const type of RIASEC_TYPES) {
      expect(INTEREST_OPTIONS[type]).toHaveLength(10);
      const recommendations = interestRecommendations(type);
      expect(recommendations.length).toBeGreaterThanOrEqual(3);
      expect(recommendations.length).toBeLessThanOrEqual(5);
      expect(new Set(recommendations.map((r) => r.major.name)).size).toBe(recommendations.length);
      for (const r of recommendations) expect(r.campus.majors).toContain(r.major);
    }
  });
  it("backup lama kompatibel; hasil terakhir ikut export/import", () => {
    const { interestTest: _, ...old } = demoData();
    expect(appDataSchema.parse(old).interestTest).toBeNull();
    const r = riasecResult(Array(10).fill("I"));
    const d = {
      ...demoData(),
      interestTest: { takenAt: "2026-12-23T11:00:00Z", top: r.top, scores: r.scores },
    };
    expect(appDataSchema.parse(JSON.parse(JSON.stringify(d))).interestTest).toEqual(d.interestTest);
  });
});
