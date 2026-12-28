import {
  RIASEC_TYPES,
  SUBTEST_IDS,
  type RiasecType,
  type Subject,
  type SubtestId,
  type Tryout,
} from "./types";

export function mean(values: number[]): number | null {
  if (values.length === 0) return null;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

const round1 = (n: number) => Math.round(n * 10) / 10;

/** Skor rata-rata satu tryout = rata-rata 7 subtes, dibulatkan. */
export function tryoutAverage(t: Tryout): number {
  return Math.round(mean(SUBTEST_IDS.map((id) => t.scores[id])) ?? 0);
}

export function sortTryouts(tryouts: Tryout[]): Tryout[] {
  return [...tryouts].sort((a, b) => a.date.localeCompare(b.date));
}

export function latestTryout(tryouts: Tryout[]): Tryout | null {
  return sortTryouts(tryouts).at(-1) ?? null;
}

/** Rata-rata tiap subtes dari seluruh riwayat tryout. */
export function subtestAverages(tryouts: Tryout[]): Record<SubtestId, number> | null {
  if (tryouts.length === 0) return null;
  const out = {} as Record<SubtestId, number>;
  for (const id of SUBTEST_IDS) {
    out[id] = Math.round(mean(tryouts.map((t) => t.scores[id])) ?? 0);
  }
  return out;
}

/** 1–2 subtes dengan rata-rata terendah. */
export function weakestSubtests(tryouts: Tryout[], count = 2): { id: SubtestId; avg: number }[] {
  const avgs = subtestAverages(tryouts);
  if (!avgs) return [];
  return SUBTEST_IDS.map((id) => ({ id, avg: avgs[id] }))
    .sort((a, b) => a.avg - b.avg)
    .slice(0, count);
}

export function subjectAverage(s: Subject): number | null {
  const m = mean(s.scores.filter((v): v is number => v !== null));
  return m === null ? null : round1(m);
}

/** Rata-rata rapor per semester (indeks 0 = semester 1). */
export function semesterAverages(subjects: Subject[]): (number | null)[] {
  return [0, 1, 2, 3, 4].map((i) => {
    const m = mean(
      subjects.map((s) => s.scores[i]).filter((v): v is number => typeof v === "number"),
    );
    return m === null ? null : round1(m);
  });
}

/** Rata-rata kumulatif seluruh nilai rapor yang sudah diisi. */
export function overallRaporAverage(subjects: Subject[]): number | null {
  const m = mean(subjects.flatMap((s) => s.scores.filter((v): v is number => v !== null)));
  return m === null ? null : round1(m);
}

/** Selisih ke target. gap > 0 berarti masih kurang. */
export function scoreGap(
  current: number | null,
  target: number,
): { gap: number; safe: boolean } | null {
  if (current === null) return null;
  const gap = round1(target - current);
  return { gap: Math.max(0, gap), safe: gap <= 0 };
}

export function countdown(dateStr: string, now: Date) {
  const target = new Date(`${dateStr}T00:00:00`);
  const ms = target.getTime() - now.getTime();
  if (Number.isNaN(ms)) return { valid: false, passed: false, days: 0, hours: 0, minutes: 0 };
  if (ms <= 0) return { valid: true, passed: true, days: 0, hours: 0, minutes: 0 };
  const totalMin = Math.floor(ms / 60000);
  return {
    valid: true,
    passed: false,
    days: Math.floor(totalMin / 1440),
    hours: Math.floor((totalMin % 1440) / 60),
    minutes: totalMin % 60,
  };
}

export function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export type Accreditation = "A" | "B" | "C";
export type SchoolCompetition = "rendah" | "sedang" | "tinggi";

/** Simulasi konservatif: kursi pecahan dibulatkan ke bawah, bukan kuota resmi. */
export function schoolQuota(
  accreditation: Accreditation,
  eRapor: boolean,
  total: number | null,
  rank: number | null,
) {
  const percent = { A: 40, B: 30, C: 20 }[accreditation] + (eRapor ? 5 : 0);
  if (total === null || !Number.isSafeInteger(total) || total < 1)
    return { percent, seats: null, ranking: null };
  const seats = Math.floor((total * percent) / 100);
  if (rank === null || !Number.isSafeInteger(rank) || rank < 1 || rank > total)
    return { percent, seats, ranking: null };
  const gap = seats - rank;
  const eligible = gap >= 0;
  // "Mepet" = paling banyak 3 peringkat di atas batas, termasuk tepat di batas.
  return { percent, seats, ranking: { eligible, gap, nearLimit: eligible && gap <= 3 } };
}

export const TKA_MIN = 0;
export const TKA_MAX = 800;

/** Ambang skor TKA (0–800) agar rapor dianggap selaras; keketatan sekolah menaikkan ambang. */
export function tkaBand(rapor: number, competition: SchoolCompetition) {
  const adjustment = { rendah: 0, sedang: 3, tinggi: 5 }[competition];
  const clampTka = (n: number) => Math.min(TKA_MAX, Math.max(TKA_MIN, Math.round(n)));
  return {
    min: clampTka((rapor - 5 + adjustment) * 8),
    near: clampTka((rapor - 15 + adjustment) * 8),
    max: clampTka(rapor * 8 + 40),
  };
}

/**
 * Heuristik latihan, bukan rumus resmi validasi TKA atau peluang lolos SNBP.
 * Rapor memakai skala 0–100, skor TKA memakai skala 0–800 (dibagi 8 agar sebanding).
 */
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
    tka > TKA_MAX
  )
    return null;
  const gap = round1(rapor - round1(tka / 8));
  const adjustment = { rendah: 0, sedang: 3, tinggi: 5 }[competition];
  const adjustedGap = round1(Math.max(0, gap) + adjustment);
  const status: "strong" | "caution" | "risk" =
    adjustedGap <= 5 ? "strong" : adjustedGap <= 15 ? "caution" : "risk";
  const band = tkaBand(rapor, competition);
  return { gap, adjustment, adjustedGap, status, bandMin: band.min, bandMax: band.max };
}

export type Selectivity = "sangat-ketat" | "ketat" | "sedang" | "longgar";

/** Label keketatan prodi dari estimasi skor aman SNBT (0–1000). */
export function selectivity(snbt: number): Selectivity {
  if (snbt >= 720) return "sangat-ketat";
  if (snbt >= 680) return "ketat";
  if (snbt >= 640) return "sedang";
  return "longgar";
}

export type Achievement = "none" | "kab" | "prov" | "nasional";
export type AlumniTrack = "baik" | "belum" | "buruk";
export type SnbpZone = "hijau" | "aman" | "waspada";

/** Bobot simulasi peluang SNBP Sobat PTN — heuristik latihan, bukan rumus SNPMB. */
export const SNBP_WEIGHTS = {
  base: 50,
  rapor: 6,
  pendukung: 2,
  achievement: { none: 0, kab: 3, prov: 6, nasional: 10 },
  accreditation: { A: 3, B: 0, C: -5 },
  alumni: { baik: 5, belum: 0, buruk: -10 },
  min: 5,
  max: 95,
  green: 70,
  safe: 50,
} as const;

const validScore100 = (n: number | null): n is number =>
  n !== null && Number.isFinite(n) && n >= 0 && n <= 100;

export function snbpChance(input: {
  rapor: number | null;
  pendukung: [number | null, number | null];
  target: number;
  achievement: Achievement;
  accreditation: Accreditation;
  alumni: AlumniTrack;
}) {
  const [p1, p2] = input.pendukung;
  if (!validScore100(input.rapor) || !validScore100(p1) || !validScore100(p2)) return null;
  const w = SNBP_WEIGHTS;
  const pendukungAvg = round1((p1 + p2) / 2);
  const raporGap = round1(input.rapor - input.target);
  const pendukungGap = round1(pendukungAvg - input.target);
  const bonus =
    w.achievement[input.achievement] +
    w.accreditation[input.accreditation] +
    w.alumni[input.alumni];
  const raw = w.base + w.rapor * raporGap + w.pendukung * pendukungGap + bonus;
  const chance = Math.round(clamp(raw, w.min, w.max));
  const zone: SnbpZone = chance >= w.green ? "hijau" : chance >= w.safe ? "aman" : "waspada";
  return { chance, zone, raporGap, pendukungAvg, pendukungGap, bonus };
}

export interface SnbpOption {
  id: string;
  campusId: string;
  label: string;
  estimate: number;
  chance: number;
  zone: SnbpZone;
}

/**
 * Pilihan 1 = prodi tujuan (lebih ketat), Pilihan 2 = cadangan Zona Hijau paling bergengsi.
 * Jika prodi tujuan masih Zona Waspada, Pilihan 1 diganti prodi Zona Aman/Hijau paling ketat.
 */
export function snbpChoiceOrder(chosen: SnbpOption, options: SnbpOption[]) {
  const others = options.filter((o) => o.id !== chosen.id);
  const byPrestige = (a: SnbpOption, b: SnbpOption) =>
    Number(b.campusId === chosen.campusId) - Number(a.campusId === chosen.campusId) ||
    b.estimate - a.estimate ||
    b.chance - a.chance;
  const green = others.filter((o) => o.zone === "hijau" && o.estimate <= chosen.estimate);
  const backup =
    [...green].sort(byPrestige)[0] ?? [...others].sort((a, b) => b.chance - a.chance)[0] ?? null;
  if (chosen.zone !== "waspada") return { first: chosen, second: backup, replaced: false };
  const reach = others
    .filter((o) => o.zone !== "waspada" && o.id !== backup?.id)
    .sort((a, b) => b.estimate - a.estimate || b.chance - a.chance)[0];
  return { first: reach ?? chosen, second: backup, replaced: reach !== undefined };
}

/** Skor TO terakhir dibanding estimasi skor aman; subtes prioritas = selisih terbesar ke target. */
export function snbtGapAnalysis(latest: Tryout | null, target: number, count = 3) {
  if (!latest) return null;
  const average = tryoutAverage(latest);
  const priorities = SUBTEST_IDS.map((id) => ({
    id,
    score: latest.scores[id],
    need: target - latest.scores[id],
  }))
    .filter((s) => s.need > 0)
    .sort((a, b) => b.need - a.need)
    .slice(0, count);
  return { average, gap: Math.max(0, target - average), safe: average >= target, priorities };
}

/** Hitung skor RIASEC dari jawaban; seri diputus dengan urutan R-I-A-S-E-C. */
export function riasecResult(answers: (RiasecType | null)[]) {
  const scores = Object.fromEntries(RIASEC_TYPES.map((t) => [t, 0])) as Record<RiasecType, number>;
  for (const a of answers) if (a) scores[a] += 1;
  const ranking = [...RIASEC_TYPES].sort((a, b) => scores[b] - scores[a]);
  return { scores, top: ranking[0] ?? "R", ranking };
}

/** Estimasi kasar Tryout Mini: dasar 300, tiap jawaban benar menambah 100 (maksimal 1000). */
export const MINI_TRYOUT_BASE = 300;
export const MINI_TRYOUT_PER_CORRECT = 100;

export function miniTryoutResult(answers: (number | null)[], keys: number[]) {
  const correct = keys.map((key, i) => answers[i] === key);
  const correctCount = correct.filter(Boolean).length;
  const answered = keys.filter((_, i) => (answers[i] ?? null) !== null).length;
  return {
    correct,
    correctCount,
    answered,
    total: keys.length,
    score: Math.min(1000, MINI_TRYOUT_BASE + MINI_TRYOUT_PER_CORRECT * correctCount),
  };
}

export type EventStatus = "segera" | "berlangsung" | "selesai";

/** Status agenda seleksi dari tanggal ISO (YYYY-MM-DD): sebelum mulai = segera, lewat tanggal akhir = selesai. */
export function eventStatus(start: string, end: string, today: string): EventStatus {
  if (today < start) return "segera";
  if (today > end) return "selesai";
  return "berlangsung";
}

/** Selisih hari kalender dari `today` ke `date` (ISO); negatif bila sudah lewat. */
export function daysUntil(date: string, today: string): number {
  const a = Date.parse(`${today}T00:00:00Z`);
  const b = Date.parse(`${date}T00:00:00Z`);
  return Math.round((b - a) / 86400000);
}
