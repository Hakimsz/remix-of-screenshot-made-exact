import { describe, expect, it } from "vitest";
import { schoolQuota, tkaValidation } from "@/lib/calc";

describe("kuota sekolah", () => {
  it.each([
    ["A", 40],
    ["B", 25],
    ["C", 5],
  ] as const)("akreditasi %s memakai %s persen", (accreditation, seats) => {
    expect(schoolQuota(accreditation, false, 100, 1).seats).toBe(seats);
  });
  it.each([
    ["A", 45],
    ["B", 30],
    ["C", 10],
  ] as const)("e-Rapor menambah 5 poin persentase pada %s", (accreditation, seats) => {
    expect(schoolQuota(accreditation, true, 100, 1).seats).toBe(seats);
  });
  it("kursi pecahan dibulatkan ke bawah", () => {
    expect(schoolQuota("B", false, 101, 25).seats).toBe(25);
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

describe("simulasi TKA transparan", () => {
  it("selisih hingga 5 kuat, hingga 15 waspada, lebih dari 15 risiko", () => {
    expect(tkaValidation(90, 85, "rendah")?.status).toBe("strong");
    expect(tkaValidation(90, 84.9, "rendah")?.status).toBe("caution");
    expect(tkaValidation(90, 75, "rendah")?.status).toBe("caution");
    expect(tkaValidation(90, 74.9, "rendah")?.status).toBe("risk");
  });
  it("keketatan sedang/tinggi menambah 3/5 poin", () => {
    expect(tkaValidation(90, 85, "sedang")?.adjustedGap).toBe(8);
    expect(tkaValidation(90, 79, "tinggi")?.status).toBe("risk");
  });
  it("TKA lebih tinggi tidak meningkatkan risiko", () => {
    expect(tkaValidation(80, 90, "tinggi")?.adjustedGap).toBe(5);
  });
  it("nilai kosong dan di luar skala tidak dihitung; nol valid", () => {
    for (const score of [null, -1, 101, NaN, Infinity])
      expect(tkaValidation(90, score, "rendah")).toBeNull();
    expect(tkaValidation(null, 90, "rendah")).toBeNull();
    expect(tkaValidation(0, 0, "rendah")?.status).toBe("strong");
  });
});
