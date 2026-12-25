import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { daysUntil, eventStatus } from "@/lib/calc";
import { ARTICLES, ARTICLE_TAGS, JALUR, SELEKSI_EVENTS } from "@/lib/info-data";
import { COUPON_CODE } from "@/lib/types";
import { routeTree } from "@/routeTree.gen";

describe("Upgrade tahap 4", () => {
  it("status agenda: Segera sebelum mulai, Berlangsung di rentang, Selesai setelah berakhir", () => {
    expect(eventStatus("2027-02-02", "2027-02-16", "2027-02-01")).toBe("segera");
    expect(eventStatus("2027-02-02", "2027-02-16", "2027-02-02")).toBe("berlangsung");
    expect(eventStatus("2027-02-02", "2027-02-16", "2027-02-16")).toBe("berlangsung");
    expect(eventStatus("2027-02-02", "2027-02-16", "2027-02-17")).toBe("selesai");
    expect(daysUntil("2026-12-29", "2026-12-25")).toBe(4);
  });
  it("jadwal memuat keempat jalur dengan rentang tanggal yang sah", () => {
    for (const jalur of JALUR) {
      expect(SELEKSI_EVENTS.some((e) => e.jalur === jalur)).toBe(true);
    }
    for (const e of SELEKSI_EVENTS) {
      expect(e.start).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(e.end >= e.start).toBe(true);
    }
    expect(new Set(SELEKSI_EVENTS.map((e) => e.id)).size).toBe(SELEKSI_EVENTS.length);
  });
  it("setiap tag punya artikel dan ada tepat 1 artikel unggulan review Skuling", () => {
    for (const tag of ARTICLE_TAGS) {
      expect(ARTICLES.some((a) => a.tag === tag)).toBe(true);
    }
    const featured = ARTICLES.filter((a) => a.featured);
    expect(featured).toHaveLength(1);
    const review = featured[0];
    expect(review?.title).toBe(
      "Review Jujur & Cara Dapat Diskon 10% Langganan Skuling untuk Pejuang SNBT",
    );
    const steps = review?.body.find((b) => b.type === "steps");
    expect(steps?.type === "steps" ? steps.items : []).toHaveLength(3);
    expect(JSON.stringify(review?.body)).toContain(COUPON_CODE);
    expect(review?.body.some((b) => b.type === "coupon")).toBe(true);
  });
  it("route baru terdaftar di router", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const path of ["/jadwal-seleksi", "/artikel-info", "/program-skuling"]) {
      expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
    }
  });
});
