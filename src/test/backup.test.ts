import { describe, expect, it } from "vitest";
import { demoData } from "@/lib/demo-data";
import { appDataSchema } from "@/lib/types";

describe("backup JSON", () => {
  it("accepts exported sample data", () => {
    expect(appDataSchema.safeParse(JSON.parse(JSON.stringify(demoData()))).success).toBe(true);
  });
  it("rejects invalid rapor scores outside 0–100", () => {
    const d = demoData();
    d.subjects[0]!.scores[0] = 101;
    expect(appDataSchema.safeParse(d).success).toBe(false);
  });
  it("rejects invalid tryout scores outside 0–1000", () => {
    const d = demoData();
    d.tryouts[0]!.scores.PM = -10;
    expect(appDataSchema.safeParse(d).success).toBe(false);
  });
  it("rejects fractional Pomodoro minutes", () => {
    const d = demoData();
    d.pomodoro.focus = 2.5;
    expect(appDataSchema.safeParse(d).success).toBe(false);
  });
  it("migrates legacy LBI/lbi keys, schedule tags, and learned IDs to LIP", () => {
    const legacy = JSON.parse(JSON.stringify(demoData()));
    const lipScore = legacy.tryouts[0].scores.LIP;
    delete legacy.tryouts[0].scores.LIP;
    legacy.tryouts[0].scores.LBI = lipScore;
    legacy.schedule.push({
      id: "legacy-lbi",
      day: 4,
      start: "19:00",
      end: "20:00",
      title: "Latihan LBI lama",
      tag: "LBI",
      done: false,
    });
    legacy.learned.push("lbi-gagasan-utama");

    const parsed = appDataSchema.parse(legacy);
    expect(parsed.tryouts[0]?.scores.LIP).toBe(lipScore);
    expect(parsed.schedule.at(-1)?.tag).toBe("LIP");
    expect(parsed.learned).toContain("lip-gagasan-utama");
  });
});
