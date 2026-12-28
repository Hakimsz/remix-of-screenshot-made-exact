import { describe, expect, it } from "vitest";

import { miniTryoutResult } from "@/lib/calc";
import { LATIHAN, MATERI } from "@/lib/materi-data";
import { TRYOUT_QUESTIONS } from "@/lib/tryout-data";
import { SUBTEST_IDS } from "@/lib/types";

describe("Upgrade tahap 3", () => {
  it("tryout mini berisi tepat 1 soal untuk tiap 7 subtes", () => {
    expect(TRYOUT_QUESTIONS.map((q) => q.subtest)).toEqual([...SUBTEST_IDS]);
    for (const q of TRYOUT_QUESTIONS) {
      expect(q.options).toHaveLength(5);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(5);
      expect(q.steps.length).toBeGreaterThanOrEqual(2);
    }
  });
  it("materi: minimal 3 topik per subtes dengan minimal 3 soal A–E per topik", () => {
    for (const id of SUBTEST_IDS) {
      const topics = MATERI.filter((m) => m.subtest === id);
      expect(topics.length).toBeGreaterThanOrEqual(3);
      for (const t of topics) {
        expect(t.questions.length).toBeGreaterThanOrEqual(3);
        for (const q of t.questions) {
          expect(q.options).toHaveLength(5);
          expect(q.answer).toBeGreaterThanOrEqual(0);
          expect(q.answer).toBeLessThan(5);
          expect(q.steps.length).toBeGreaterThanOrEqual(2);
        }
      }
    }
  });
  it("latihan soal: minimal 2 soal A–E per subtes", () => {
    for (const id of SUBTEST_IDS) {
      expect(LATIHAN.filter((q) => q.subtest === id).length).toBeGreaterThanOrEqual(2);
    }
    for (const q of LATIHAN) {
      expect(q.options).toHaveLength(5);
      expect(q.options[q.answer]).toBeDefined();
    }
    expect(new Set(LATIHAN.map((q) => q.id)).size).toBe(LATIHAN.length);
  });
  it("rapor mini menandai benar/salah dan soal kosong dihitung salah", () => {
    const r = miniTryoutResult([1, 0, null, 2], [1, 1, 3, 2]);
    expect(r.correct).toEqual([true, false, false, true]);
    expect(r.correctCount).toBe(2);
    expect(r.answered).toBe(3);
    expect(r.score).toBe(500);
  });
  it("estimasi skor: 0 benar = 300, semua benar = 1000", () => {
    const keys = TRYOUT_QUESTIONS.map((q) => q.answer);
    expect(
      miniTryoutResult(
        keys.map(() => null),
        keys,
      ).score,
    ).toBe(300);
    expect(miniTryoutResult(keys, keys).score).toBe(1000);
  });
});
