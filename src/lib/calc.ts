export const TKA_MIN = 0;
export const TKA_MAX = 800;

/** Evaluasi keselarasan rapor (0–100) dengan skor TKA (0–800) untuk kebutuhan latihan. */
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
    tka < TKA_MIN ||
    tka > TKA_MAX
  ) {
    return null;
  }

  const normalizedTka = round1(tka / 8);
  const gap = round1(rapor - normalizedTka);
  const adjustment = { rendah: 0, sedang: 3, tinggi: 5 }[competition];
  const adjustedGap = round1(Math.max(0, gap) + adjustment);
  const status = adjustedGap <= 5 ? "strong" : adjustedGap <= 15 ? "caution" : "risk";

  const bandMin = Math.max(TKA_MIN, Math.round(rapor * 8 - 80));
  const bandMax = Math.min(TKA_MAX, Math.round(rapor * 8 + 40));

  return {
    gap,
    adjustment,
    adjustedGap,
    normalizedTka,
    bandMin,
    bandMax,
    status,
  };
}
