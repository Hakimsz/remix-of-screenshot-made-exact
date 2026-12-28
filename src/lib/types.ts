import { z } from "zod";

export const SUBTEST_IDS = ["PU", "PPU", "PBM", "PK", "LIP", "LBE", "PM"] as const;
export type SubtestId = (typeof SUBTEST_IDS)[number];

export const SUBTESTS: Record<SubtestId, { name: string; tip: string }> = {
  PU: {
    name: "Penalaran Umum",
    tip: "Kerjakan 15 soal silogisme & penalaran analitik tiap hari. Ubah dulu premis jadi simbol (p → q) sebelum memilih jawaban.",
  },
  PPU: {
    name: "Pengetahuan & Pemahaman Umum",
    tip: "Baca 1 artikel opini per hari, lalu tulis ide pokok dan 5 kata sulit beserta makna sesuai konteksnya.",
  },
  PBM: {
    name: "Pemahaman Bacaan & Menulis",
    tip: "Hafalkan pasangan konjungsi yang benar dan latihan 20 soal kalimat efektif & ejaan (PUEBI) per hari.",
  },
  PK: {
    name: "Pengetahuan Kuantitatif",
    tip: "Ulangi konsep dasar aljabar, persentase, dan perbandingan. Drill 20 soal berwaktu, maksimal 1 menit per soal.",
  },
  LIP: {
    name: "Literasi Ilmu Pengetahuan",
    tip: "Latihan 3 teks ilmiah & sosial per hari: identifikasi hipotesis, bukti data, serta simpulan logis sebelum membaca opsi.",
  },
  LBE: {
    name: "Literasi Bahasa Inggris",
    tip: "Baca 2 teks berbahasa Inggris per hari dan latihan soal main idea, inference, serta vocabulary in context.",
  },
  PM: {
    name: "Penalaran Matematika",
    tip: "Latihan soal cerita kontekstual: terjemahkan cerita ke persamaan dulu, baru hitung. Targetkan 10 soal HOTS per hari.",
  },
};

export const RIASEC_TYPES = ["R", "I", "A", "S", "E", "C"] as const;
export type RiasecType = (typeof RIASEC_TYPES)[number];

export const DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"] as const;
export const SEMESTERS = [1, 2, 3, 4, 5] as const;
export const SCHEDULE_TAGS = [...SUBTEST_IDS, "UMUM"] as const;
export type ScheduleTag = (typeof SCHEDULE_TAGS)[number];

export const COUPON_CODE = "SKL-GASAMBIS";
export const SKULING_URL = "https://skuling.id/paket/";
export const BRAND_HANDLE = "@sobatptn_id";

const scoresSchema = z.preprocess(
  (val) => {
    if (val && typeof val === "object" && !Array.isArray(val)) {
      const obj = val as Record<string, unknown>;
      if (obj["LIP"] === undefined && (obj["LBI"] !== undefined || obj["lbi"] !== undefined)) {
        return { ...obj, LIP: obj["LBI"] ?? obj["lbi"] };
      }
    }
    return val;
  },
  z.object({
    PU: z.number().min(0).max(1000),
    PPU: z.number().min(0).max(1000),
    PBM: z.number().min(0).max(1000),
    PK: z.number().min(0).max(1000),
    LIP: z.number().min(0).max(1000),
    LBE: z.number().min(0).max(1000),
    PM: z.number().min(0).max(1000),
  }),
);

const targetSchema = z.object({
  id: z.string(),
  campus: z.string(),
  major: z.string(),
  type: z.enum(["PTN", "PTS", "Vokasi"]),
  snbt: z.number().min(0).max(1000),
  rapor: z.number().min(0).max(100),
});

const subjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  pendukung: z.boolean(),
  scores: z.array(z.number().min(0).max(100).nullable()).length(5),
});

const tryoutSchema = z.object({
  id: z.string(),
  name: z.string(),
  date: z.string(),
  scores: scoresSchema,
});

const blockSchema = z.object({
  id: z.string(),
  day: z.number().int().min(0).max(6),
  start: z.string(),
  end: z.string(),
  title: z.string(),
  tag: z.preprocess(
    (val) => (typeof val === "string" && val.toUpperCase() === "LBI" ? "LIP" : val),
    z.enum(SCHEDULE_TAGS),
  ),
  done: z.boolean(),
});

const riasecCount = z.number().int().min(0).max(10);
const interestSchema = z.object({
  takenAt: z.string(),
  top: z.enum(RIASEC_TYPES),
  scores: z.object({
    R: riasecCount,
    I: riasecCount,
    A: riasecCount,
    S: riasecCount,
    E: riasecCount,
    C: riasecCount,
  }),
});

export const appDataSchema = z.object({
  version: z.literal(1),
  isDemo: z.boolean(),
  exams: z.object({ snbp: z.string(), snbt: z.string(), tka: z.string() }),
  targets: z.array(targetSchema),
  primaryTargetId: z.string().nullable(),
  subjects: z.array(subjectSchema),
  tryouts: z.array(tryoutSchema),
  learned: z.preprocess(
    (val) =>
      Array.isArray(val)
        ? val.map((item) => (typeof item === "string" ? item.replace(/^lbi-/i, "lip-") : item))
        : val,
    z.array(z.string()),
  ),
  schedule: z.array(blockSchema),
  pomodoro: z.object({
    focus: z.number().int().min(1).max(180),
    rest: z.number().int().min(1).max(60),
  }),
  /** Hasil Tes Minat Jurusan terakhir; data lama tanpa kolom ini tetap valid. */
  interestTest: interestSchema.nullable().default(null),
});

export type AppData = z.infer<typeof appDataSchema>;
export type Target = z.infer<typeof targetSchema>;
export type Subject = z.infer<typeof subjectSchema>;
export type Tryout = z.infer<typeof tryoutSchema>;
export type ScheduleBlock = z.infer<typeof blockSchema>;
export type InterestResult = z.infer<typeof interestSchema>;
export type ExamKey = keyof AppData["exams"];

export const EXAM_LABELS: Record<ExamKey, string> = { snbp: "SNBP", snbt: "SNBT", tka: "TKA" };
