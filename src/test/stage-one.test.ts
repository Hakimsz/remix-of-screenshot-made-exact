import { describe, expect, it } from "vitest";
import { schoolQuota, selectivity, tkaBand, tkaValidation } from "@/lib/calc";

describe("kuota sekolah", () => {
  it.each([
    ["A", 40],
    ["B", 30],
    ["C", 20],
  ] as const)("akreditasi %s memakai %s persen", (accreditation, seats) => {
    expect(schoolQuota(accreditation, false, 100, 1).seats).toBe(seats);
  });
  it.each([
    ["A", 45],
    ["B", 35],
    ["C", 25],
  ] as const)("e-Rapor menambah 5 poin persentase pada %s", (accreditation, seats) => {
    expect(schoolQuota(accreditation, true, 100, 1).seats).toBe(seats);
  });
  it("kursi pecahan dibulatkan ke bawah", () => {
    expect(schoolQuota("B", false, 101, 25).seats).toBe(30);
  });
  it("peringkat tepat di batas eligible, berikutnya belum eligible", () => {
    expect(schoolQuota("A", false, 100, 40).ranking).toEqual({
      eligible: true,
      gap: 0,
      nearLimit: true,
    });
    expect(schoolQuota("A", false, 100, 41).ranking).toEqual({
      eligible: false,
      gap: -1,
      nearLimit: false,
    });
  });
  it("mepet berarti 0–3 peringkat di atas batas", () => {
    expect(schoolQuota("A", false, 100, 37).ranking?.nearLimit).toBe(true);
    expect(schoolQuota("A", false, 100, 36).ranking?.nearLimit).toBe(false);
  });
  it("input kosong atau tidak valid tidak memberi status", () => {
    for (const total of [null, 0, -1, 1.5, Infinity])
      expect(schoolQuota("A", false, total, 1).seats).toBeNull();
    for (const rank of [null, 0, -1, 101, 1.5, NaN])
      expect(schoolQuota("A", false, 100, rank).ranking).toBeNull();
    expect(schoolQuota("C", false, 1, 1).ranking?.eligible).toBe(false);
  });
});

describe("simulasi TKA skala 0–800", () => {
  it("selisih hingga 5 kuat, hingga 15 waspada, lebih dari 15 risiko", () => {
    expect(tkaValidation(90, 680, "rendah")?.status).toBe("strong");
    expect(tkaValidation(90, 672, "rendah")?.status).toBe("caution");
    expect(tkaValidation(90, 600, "rendah")?.status).toBe("caution");
    expect(tkaValidation(90, 592, "rendah")?.status).toBe("risk");
  });
  it("keketatan sedang/tinggi menaikkan ambang 3/5 poin rapor", () => {
    expect(tkaValidation(90, 680, "sedang")?.adjustedGap).toBe(8);
    expect(tkaValidation(90, 632, "tinggi")?.status).toBe("risk");
  });
  it("TKA lebih tinggi tidak meningkatkan risiko", () => {
    expect(tkaValidation(80, 720, "tinggi")?.adjustedGap).toBe(5);
  });
  it("skor TKA berlaku 0–800; kosong dan di luar skala tidak dihitung", () => {
    for (const score of [null, -1, 801, NaN, Infinity])
      expect(tkaValidation(90, score, "rendah")).toBeNull();
    expect(tkaValidation(null, 700, "rendah")).toBeNull();
    expect(tkaValidation(101, 700, "rendah")).toBeNull();
    expect(tkaValidation(0, 0, "rendah")?.status).toBe("strong");
    expect(tkaValidation(100, 800, "rendah")?.status).toBe("strong");
  });
  it("rentang acuan selaras dengan status: skor di batas bawah = tervalidasi", () => {
    const r = tkaValidation(90, 680, "rendah");
    expect(r?.bandMin).toBe(680);
    expect(r?.bandMax).toBe(760);
    expect(tkaBand(90, "tinggi").min).toBe(720);
    expect(tkaBand(100, "rendah").max).toBe(800);
  });
  it("keketatan prodi dari estimasi skor aman", () => {
    expect(selectivity(745)).toBe("sangat-ketat");
    expect(selectivity(690)).toBe("ketat");
    expect(selectivity(650)).toBe("sedang");
    expect(selectivity(600)).toBe("longgar");
  });
});
