const round1 = (n: number) => Math.round(n * 10) / 10;

export type SchoolCompetition = "rendah" | "sedang" | "tinggi";

export function tkaValidation(
  rapor: number | null,
  tka: number | null,
  competition: SchoolCompetition,
) {
  if (
    rapor === null ||
    tka === null ||
    !Number.isFinite(rapor) ||
    !Number.isFinite(tka) ||
    rapor < 0 ||
    rapor > 100 ||
    tka < 0 ||
    tka > 800
  ) {
    return null;
  }
  const normalizedTka = round1(tka / 8);
  const gap = round1(rapor - normalizedTka);
  const adjustment = { rendah: 0, sedang: 3, tinggi: 5 }[competition];
  const adjustedGap = round1(Math.max(0, gap) + adjustment);
  const status = adjustedGap <= 5 ? "strong" : adjustedGap <= 15 ? "caution" : "risk";
  return { gap, adjustment, adjustedGap, status };
}
