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
});
