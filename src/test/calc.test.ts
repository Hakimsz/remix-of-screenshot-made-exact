import { describe, expect, it } from "vitest";

import { overallRaporAverage, scoreGap, semesterAverages, tryoutAverage, weakestSubtests } from "@/lib/calc";
import type { Subject, Tryout } from "@/lib/types";

const to = (id: string, date: string, s: number[]): Tryout => ({
  id,
  name: id,
  date,
  scores: { PU: s[0]!, PPU: s[1]!, PBM: s[2]!, PK: s[3]!, LBI: s[4]!, LBE: s[5]!, PM: s[6]! },
});

describe("aturan perhitungan Sobat PTN", () => {
  it("gap skor: TO 590 vs estimasi aman 695 = kurang 105 poin", () => {
    expect(scoreGap(590, 695)).toEqual({ gap: 105, safe: false });
    expect(scoreGap(700, 695)).toEqual({ gap: 0, safe: true });
    expect(scoreGap(null, 695)).toBeNull();
  });

  it("skor tryout = rata-rata 7 subtes", () => {
    expect(tryoutAverage(to("a", "2026-01-01", [620, 600, 610, 540, 640, 590, 530]))).toBe(590);
  });

  it("subtes terlemah = rata-rata terendah dari seluruh riwayat TO", () => {
    const list = [
      to("a", "2026-01-01", [580, 560, 570, 500, 600, 550, 490]),
      to("b", "2026-02-01", [620, 600, 610, 540, 640, 590, 530]),
    ];
    expect(weakestSubtests(list)).toEqual([
      { id: "PM", avg: 510 },
      { id: "PK", avg: 520 },
    ]);
    expect(weakestSubtests([])).toEqual([]);
  });

  it("rata-rata rapor per semester dan kumulatif mengabaikan nilai kosong", () => {
    const subjects: Subject[] = [
      { id: "1", name: "MTK", pendukung: true, scores: [80, 90, null, null, null] },
      { id: "2", name: "BIN", pendukung: false, scores: [90, null, null, null, null] },
    ];
    expect(semesterAverages(subjects)).toEqual([85, 90, null, null, null]);
    expect(overallRaporAverage(subjects)).toBe(86.7);
  });
});
