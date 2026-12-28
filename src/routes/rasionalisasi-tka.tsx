import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ClipboardCheck, GraduationCap, ShieldCheck, Target } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  EmptyState,
  InfoNote,
  PageHero,
  Panel,
  StatusPill,
  type StatusKind,
} from "@/components/page-bits";
import { TkaPracticeCTA } from "@/components/skuling";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  overallRaporAverage,
  semesterAverages,
  TKA_MAX,
  TKA_MIN,
  tkaValidation,
  type SchoolCompetition,
} from "@/lib/calc";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/rasionalisasi-tka")({
  head: () => ({
    meta: [
      { title: "Rasionalisasi TKA & Rapor (0–800) — Sobat PTN" },
      {
        name: "description",
        content:
          "Bandingkan rata-rata rapor semester 1–5 dengan skor TKA skala 0–800 untuk menyusun strategi belajar.",
      },
      { property: "og:title", content: "Rasionalisasi TKA & Rapor — Sobat PTN" },
      {
        property: "og:description",
        content: "Simulasi perbandingan rapor dan TKA skala 0–800, lengkap dengan saran belajar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TkaValidationPage,
});

type ValidationStatus = "strong" | "caution" | "risk";

const STATUS_META: Record<
  ValidationStatus,
  { label: string; desc: string; kind: StatusKind; angle: number }
> = {
  strong: {
    label: "Tervalidasi",
    desc: "Skor TKA-mu selaras dan masuk rentang acuan untuk nilai rapor sepertimu.",
    kind: "good",
    angle: 48,
  },
  caution: {
    label: "Hampir tervalidasi",
    desc: "Skormu sedikit di bawah rentang acuan. Perlu penguatan di beberapa mapel utama.",
    kind: "warn",
    angle: 0,
  },
  risk: {
    label: "Perlu perhatian",
    desc: "Jarak antara rapor dan skor TKA cukup lebar. Fokuskan latihan terarah sejak dini.",
    kind: "bad",
    angle: -48,
  },
};

const MAPEL_BARS = [
  {
    name: "Bahasa Indonesia",
    short: "BI",
    offset: 30,
    refScore: 532,
    color: "#EC4899",
    badge: "Wajib",
  },
  {
    name: "Matematika",
    short: "MTK",
    offset: -25,
    refScore: 487,
    color: "#3B82F6",
    badge: "Wajib",
  },
  {
    name: "Bahasa Inggris",
    short: "ING",
    offset: -70,
    refScore: 390,
    color: "#8B5CF6",
    badge: "Wajib",
  },
  {
    name: "Mapel Pendukung 1",
    short: "P1",
    offset: 45,
    refScore: 525,
    color: "#14B8A6",
    badge: "Pendukung",
  },
  {
    name: "Mapel Pendukung 2",
    short: "P2",
    offset: -15,
    refScore: 440,
    color: "#F59E0B",
    badge: "Pendukung",
  },
] as const;

const CHECKLIST = [
  {
    icon: ClipboardCheck,
    title: "TKA lengkap",
    desc: "Skor TKA skala 0–800 sudah terisi untuk pembanding.",
    color: "bg-sky-100 text-sky-700",
  },
  {
    icon: ShieldCheck,
    title: "Rapor semua mapel",
    desc: "Rata-rata rapor dibandingkan dengan skor acuan TKA.",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: Target,
    title: "Mapel pendukung",
    desc: "Dua mapel pilihan selaras dengan prodi yang dituju.",
    color: "bg-violet-100 text-violet-700",
  },
  {
    icon: GraduationCap,
    title: "Prodi tujuan",
    desc: "Lanjutkan cek peluang dan kuota sekolahmu.",
    color: "bg-amber-100 text-amber-800",
  },
] as const;

function parseDecimal(raw: string): number | null {
  const normalized = raw.trim().replace(",", ".");
  if (normalized === "") return null;
  const num = Number(normalized);
  return Number.isFinite(num) ? num : null;
}

function StatusGauge({ status }: { status: ValidationStatus }) {
  const meta = STATUS_META[status];
  return (
    <div className="mx-auto flex w-48 flex-col items-center sm:w-56" aria-hidden="true">
      <svg viewBox="0 0 220 124" className="h-auto w-full overflow-visible">
        <path
          d="M 28 108 A 82 82 0 0 1 78 32"
          fill="none"
          stroke="#FB7185"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M 88 29 A 82 82 0 0 1 132 29"
          fill="none"
          stroke="#FACC15"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M 142 32 A 82 82 0 0 1 192 108"
          fill="none"
          stroke="#34D399"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <g transform={`translate(110 108) rotate(${meta.angle})`}>
          <polygon points="-5,0 0,-68 5,0" fill="#FFFFFF" />
          <circle cx="0" cy="0" r="9" fill="#FFFFFF" />
          <circle cx="0" cy="0" r="4.5" fill="#1E3A8A" />
        </g>
      </svg>
      <div className="-mt-1 flex w-full justify-between px-4 text-[10px] font-bold text-white/75">
        <span>Perlu cek</span>
        <span>Hampir</span>
        <span>Selaras</span>
      </div>
    </div>
  );
}

function StepPill({ n, title, desc }: { n: number; title: string; desc: string }) {
  return (
    <div className="card-surface flex items-start gap-3 p-3.5">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-primary-foreground">
        {n}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-bold text-foreground">{title}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{desc}</p>
      </div>
    </div>
  );
}

function TkaValidationPage() {
  const { data } = useStore();
  const trackerAverage = overallRaporAverage(data.subjects);
  const [manualRapor, setManualRapor] = useState<string | null>(null);
  const [tka, setTka] = useState("");
  const [competition, setCompetition] = useState<SchoolCompetition>("rendah");

  const rapor = manualRapor ?? (trackerAverage === null ? "" : String(trackerAverage));
  const raporNum = parseDecimal(rapor);
  const tkaNum = parseDecimal(tka);

  const validRapor = raporNum !== null && raporNum >= 0 && raporNum <= 100;
  const validTka = tkaNum !== null && tkaNum >= TKA_MIN && tkaNum <= TKA_MAX;

  const result = tkaValidation(validRapor ? raporNum : null, validTka ? tkaNum : null, competition);
  const completeSemesters = semesterAverages(data.subjects).every((v) => v !== null);

  const raporScaled =
    raporNum !== null && validRapor ? Math.min(TKA_MAX, Math.round(raporNum * 8)) : 0;
  const compareData =
    result && raporNum !== null && tkaNum !== null
      ? [
          { name: "Rapor (acuan 0–800)", nilai: raporScaled, color: "#10B981" },
          { name: "Skor TKA (0–800)", nilai: Math.round(tkaNum), color: "#0EA5E9" },
        ]
      : [];

  return (
    <div className="tone-sky space-y-5">
      <PageHero
        tone="sky"
        eyebrow="Simulasi SNBP · Skala TKA 0–800"
        title="Sudah Yakin Nilai Rapor Kamu"
        highlight="Tervalidasi TKA?"
        desc="Bandingkan rata-rata rapor semester 1–5 dengan skor TKA skala 0–800 untuk memetakan keselarasan nilaimu sebelum memilih strategi."
        actions={
          <>
            <Button asChild variant="cta" className="rounded-full">
              <a href="#form-tka">Cek nilaiku sekarang ↓</a>
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="rounded-full"
              onClick={() => {
                setManualRapor("89");
                setTka("680");
                setCompetition("rendah");
              }}
            >
              Lihat contoh hasil
            </Button>
          </>
        }
      />

      <section aria-label="Langkah penggunaan" className="grid gap-3 sm:grid-cols-3">
        <StepPill
          n={1}
          title="Isi nilai rapor"
          desc="Rata-rata semester 1–5 dari SNBP Tracker atau input manual (0–100)."
        />
        <StepPill
          n={2}
          title="Isi skor TKA (0–800)"
          desc="Masukkan estimasi atau hasil skor TKA pada skala 0–800."
        />
        <StepPill
          n={3}
          title="Lihat hasilnya"
          desc="Cek status keselarasan, posisi tiap mapel, dan langkah berikutnya."
        />
      </section>

      {result && raporNum !== null && tkaNum !== null ? (
        <section className="card-surface overflow-hidden p-4 sm:p-6" aria-live="polite">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-foreground sm:text-lg">
                Kesimpulan untuk seluruh rapor
              </h2>
              <p className="text-xs text-muted-foreground sm:text-sm">
                Rata-rata rapor dibandingkan dengan skor TKA skala 0–800 untuk gambaran awal.
              </p>
            </div>
            <StatusPill kind="info" className="px-3 py-1 text-xs">
              Skala TKA 0–800
            </StatusPill>
          </div>

          <div className="grid items-center gap-5 rounded-3xl bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#0284C7] p-5 text-white md:grid-cols-[auto_minmax(0,1fr)] md:p-7">
            <StatusGauge status={result.status} />

            <div className="min-w-0 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-100">
                  Hasil validasi rapor dengan TKA
                </p>
                <p
                  className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl"
                  data-testid="tka-status"
                >
                  {STATUS_META[result.status].label}
                </p>
                <p className="mt-1.5 max-w-xl text-sm text-sky-100">
                  {STATUS_META[result.status].desc}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-5">
                <div className="flex size-20 flex-col items-center justify-center rounded-full bg-amber-300 text-amber-950 shadow-sm sm:size-22">
                  <span className="text-2xl font-extrabold leading-none tabular-nums">
                    {raporNum}
                  </span>
                  <span className="mt-1 text-[10px] font-bold">Rapor</span>
                </div>

                <span
                  className="hidden text-lg tracking-widest text-white/50 sm:inline"
                  aria-hidden
                >
                  ····
                </span>

                <div className="flex size-20 flex-col items-center justify-center rounded-full bg-emerald-300 text-emerald-950 shadow-sm sm:size-22">
                  <span className="text-2xl font-extrabold leading-none tabular-nums">
                    {Math.round(tkaNum)}
                  </span>
                  <span className="mt-1 text-[10px] font-bold">Skor TKA</span>
                </div>

                <div className="rounded-2xl bg-white/15 px-4 py-3 backdrop-blur-xs">
                  <p className="text-[11px] font-semibold text-sky-100">Rentang acuan TKA</p>
                  <p className="mt-0.5 text-xl font-extrabold tabular-nums sm:text-2xl">
                    {result.bandMin}–{result.bandMax}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <div
        id="form-tka"
        className="grid scroll-mt-20 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]"
      >
        <Panel
          title="Nilai & konteks sekolah"
          desc="Rapor memakai skala 0–100 dan skor TKA memakai skala 0–800."
        >
          <div className="space-y-5">
            <div className="space-y-2 rounded-2xl border border-emerald-100 bg-emerald-50/40 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="rapor-average" className="text-sm font-bold text-foreground">
                  Rata-rata rapor semester 1–5
                </label>
                <StatusPill kind="good">Skala 0–100</StatusPill>
              </div>
              <Input
                id="rapor-average"
                type="text"
                inputMode="decimal"
                placeholder="Contoh: 89"
                className="h-11 bg-card text-base font-bold tabular-nums"
                value={rapor}
                onChange={(e) => setManualRapor(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                {manualRapor === null
                  ? data.isDemo
                    ? "Sumber: data contoh SNBP Tracker, bukan nilai pribadimu."
                    : "Sumber: nilai yang sudah diisi di SNBP Tracker."
                  : "Sumber: nilai yang kamu masukkan manual."}
              </p>
              {manualRapor === null && trackerAverage !== null && !completeSemesters && (
                <p className="text-xs text-primary">
                  Belum semua semester terisi; rata-rata memakai nilai yang tersedia.
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-full bg-card"
                  disabled={trackerAverage === null}
                  onClick={() => setManualRapor(null)}
                >
                  Gunakan rapor dari tracker
                </Button>
                {trackerAverage === null && (
                  <Link to="/snbp" className="text-xs font-bold text-primary underline">
                    Lengkapi SNBP Tracker →
                  </Link>
                )}
              </div>
              {rapor !== "" && !validRapor && (
                <p className="text-xs font-semibold text-destructive" role="alert">
                  Nilai rapor harus antara 0 dan 100.
                </p>
              )}
            </div>

            <div className="space-y-2 rounded-2xl border border-sky-100 bg-sky-50/40 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="tka-score" className="text-sm font-bold text-foreground">
                  Estimasi / hasil skor TKA
                </label>
                <StatusPill kind="info">Skala 0–800</StatusPill>
              </div>
              <Input
                id="tka-score"
                type="text"
                inputMode="decimal"
                placeholder="Masukkan skor 0–800 (mis. 680)"
                className="h-11 bg-card text-base font-bold tabular-nums"
                value={tka}
                onChange={(e) => setTka(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Rentang skor TKA yang diterima adalah {TKA_MIN} sampai {TKA_MAX}.
              </p>
              {tka !== "" && !validTka && (
                <p className="text-xs font-semibold text-destructive" role="alert">
                  Skor TKA harus antara {TKA_MIN} dan {TKA_MAX}.
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="school-competition" className="text-sm font-bold text-foreground">
                Tingkat keketatan sekolah
              </label>
              <Select
                value={competition}
                onValueChange={(value) => {
                  if (value === "rendah" || value === "sedang" || value === "tinggi")
                    setCompetition(value);
                }}
              >
                <SelectTrigger id="school-competition" className="h-11 bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rendah">Rendah — persaingan longgar</SelectItem>
                  <SelectItem value="sedang">Sedang — persaingan menengah</SelectItem>
                  <SelectItem value="tinggi">Tinggi — persaingan ketat</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Gambaran pribadi persaingan akademik sekolahmu; sekolah lebih ketat memiliki acuan
                keselarasan yang sedikit lebih tinggi.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={() => {
                  setManualRapor(null);
                  setTka("");
                  setCompetition("rendah");
                }}
              >
                Kosongkan skor TKA
              </Button>
            </div>
          </div>
        </Panel>

        <Panel
          title="Perbandingan Rapor vs TKA (0–800)"
          desc="Grafik keselarasan acuan rapor dan estimasi posisi tiap mata uji."
        >
          <div className="space-y-4" aria-live="polite" aria-atomic="true">
            {result && raporNum !== null && tkaNum !== null ? (
              <>
                <div className="rounded-2xl border border-border bg-muted/25 p-3 sm:p-4">
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={compareData}
                        margin={{ top: 20, right: 16, left: -12, bottom: 0 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="var(--border)"
                          strokeOpacity={0.6}
                          vertical={false}
                        />
                        <XAxis
                          dataKey="name"
                          tick={{ fontSize: 12, fontWeight: 600 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          domain={[TKA_MIN, TKA_MAX]}
                          ticks={[0, 200, 400, 600, 800]}
                          tick={{ fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          formatter={(val: number) => [`${val} / 800`, "Skor"]}
                          contentStyle={{ borderRadius: 12, borderColor: "var(--border)" }}
                        />
                        <Bar
                          isAnimationActive={false}
                          dataKey="nilai"
                          radius={[10, 10, 0, 0]}
                          barSize={56}
                        >
                          {compareData.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                          <LabelList
                            dataKey="nilai"
                            position="top"
                            style={{ fontSize: 13, fontWeight: 800, fill: "var(--foreground)" }}
                          />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-3.5">
                    <p className="text-xs font-semibold text-sky-800">Rentang acuan</p>
                    <p className="mt-1 text-xl font-extrabold tabular-nums text-sky-700 sm:text-2xl">
                      {result.bandMin}–{result.bandMax}
                    </p>
                    <p className="mt-0.5 text-[11px] text-sky-900/70">Skala TKA 0–800</p>
                  </div>
                  <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3.5">
                    <p className="text-xs font-semibold text-indigo-800">Status keseluruhan</p>
                    <div className="mt-1.5">
                      <StatusPill
                        kind={STATUS_META[result.status].kind}
                        className="px-3 py-1 text-xs"
                      >
                        {STATUS_META[result.status].label}
                      </StatusPill>
                    </div>
                    <p className="mt-1 text-[11px] text-indigo-900/70">Keketatan: {competition}</p>
                  </div>
                </div>

                <div className="space-y-2.5 rounded-2xl border border-border bg-card p-3.5 sm:p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-extrabold text-foreground">Posisi tiap mapel</p>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <span className="size-2.5 rounded-full bg-primary" /> Skormu
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-2 w-4 rounded-full bg-emerald-200" /> Rentang acuan
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-3 w-0.5 bg-foreground/70" /> Acuan nasional
                      </span>
                    </div>
                  </div>
                  <div className="hidden justify-between px-12 text-[10px] font-bold text-muted-foreground sm:flex">
                    <span>0</span>
                    <span>200</span>
                    <span>400</span>
                    <span>600</span>
                    <span>800</span>
                  </div>
                  <div className="space-y-2.5">
                    {MAPEL_BARS.map((m) => {
                      const est = Math.max(
                        TKA_MIN,
                        Math.min(TKA_MAX, Math.round(tkaNum + m.offset)),
                      );
                      const bandLeft = (result.bandMin / TKA_MAX) * 100;
                      const bandWidth = Math.max(
                        4,
                        ((result.bandMax - result.bandMin) / TKA_MAX) * 100,
                      );
                      const refLeft = (m.refScore / TKA_MAX) * 100;
                      const scoreLeft = (est / TKA_MAX) * 100;
                      const subjectEval = tkaValidation(raporNum, est, competition);
                      const subjectStatus = subjectEval?.status ?? "caution";
                      return (
                        <div
                          key={m.name}
                          className="rounded-xl border border-border/70 bg-muted/20 p-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-2">
                              <span
                                className="flex size-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold text-white"
                                style={{ backgroundColor: m.color }}
                              >
                                {m.short}
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-xs font-bold text-foreground sm:text-sm">
                                  {m.name}
                                </p>
                                <p className="text-[11px] text-muted-foreground">
                                  {m.badge} · Estimasi ~{est} / 800
                                </p>
                              </div>
                            </div>
                            <StatusPill kind={STATUS_META[subjectStatus].kind}>
                              {STATUS_META[subjectStatus].label}
                            </StatusPill>
                          </div>
                          <div className="relative mt-3 h-3 rounded-full bg-muted">
                            <div
                              className="absolute inset-y-0 rounded-full opacity-35"
                              style={{
                                left: `${bandLeft}%`,
                                width: `${bandWidth}%`,
                                backgroundColor: m.color,
                              }}
                              title={`Rentang acuan ${result.bandMin}–${result.bandMax}`}
                            />
                            <span
                              aria-hidden
                              className="absolute -top-0.5 h-4 w-0.5 bg-foreground/70"
                              style={{ left: `${refLeft}%` }}
                              title={`Acuan nasional ${m.refScore}`}
                            />
                            <span
                              aria-hidden
                              className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card shadow-xs"
                              style={{ left: `${scoreLeft}%`, backgroundColor: m.color }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              <EmptyState
                icon={<ShieldCheck />}
                title="Lengkapi nilai untuk melihat indikator"
                desc="Isi rata-rata rapor (0–100) dan skor TKA (0–800). Hasil perbandingan akan tampil otomatis."
              />
            )}
          </div>
        </Panel>
      </div>

      <Panel
        title="Yang diperiksa di SNBP"
        desc="Empat aspek utama agar persiapan rapor dan pilihan prodimu lebih rapi."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CHECKLIST.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-2xl border border-border/80 bg-muted/25 p-3.5"
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl",
                    item.color,
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-foreground">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Panel>

      <section className="rounded-3xl border border-amber-200 bg-gradient-to-r from-amber-50 via-yellow-50/70 to-sky-50 p-5 shadow-card sm:p-6">
        <p className="flex items-center gap-2 text-base font-extrabold text-amber-950">
          <CheckCircle2 className="size-5 text-amber-700" /> Langkah berikutnya
        </p>
        <ol className="mt-3 grid gap-3 sm:grid-cols-2">
          {[
            {
              n: 1,
              title: "Cek ulang rapor di PDSS",
              desc: "Pastikan angka rapor yang kamu masukkan sama dengan rapor asli sekolah.",
            },
            {
              n: 2,
              title: "Lanjut ke Analisis PTN",
              desc: "Hitung peluang pilihan prodi SNBP dan cek posisi skor SNBT-mu.",
            },
            {
              n: 3,
              title: "Cek kuota eligible sekolah",
              desc: "Pastikan peringkat paralelmu berada dalam estimasi kuota sekolah.",
            },
            {
              n: 4,
              title: "Tetap siapkan UTBK–SNBT",
              desc: "Rutin berlatih di Tryout UTBK agar punya rencana cadangan yang kuat.",
            },
          ].map((step) => (
            <li
              key={step.n}
              className="flex gap-3 rounded-2xl bg-white/80 p-3.5 text-sm shadow-2xs"
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-primary-foreground">
                {step.n}
              </span>
              <div className="min-w-0">
                <p className="font-bold text-foreground">{step.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button asChild className="rounded-full">
            <Link to="/analisis-ptn" search={{ tab: "snbp" }}>
              Lanjut ke Analisis SNBP →
            </Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full bg-card">
            <Link to="/kuota-sekolah">Cek Kuota Sekolah</Link>
          </Button>
        </div>
      </section>

      <InfoNote>
        <strong>Simulasi belajar, bukan validasi resmi.</strong> Rata-rata rapor memakai skala 0–100
        dan skor TKA memakai skala 0–800 untuk membantu memetakan prioritas latihan.
      </InfoNote>

      <TkaPracticeCTA />
    </div>
  );
}
