import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ShieldCheck } from "lucide-react";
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

import { EmptyState, PageHeader, Panel } from "@/components/page-bits";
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
  type SchoolCompetition,
} from "@/lib/calc";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const TKA_MIN = 0;
const TKA_MAX = 800;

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

const MAPEL_BARS = [
  { name: "Bahasa Indonesia", offset: 30, refScore: 532, color: "#EC4899" },
  { name: "Matematika", offset: -35, refScore: 417, color: "#3B82F6" },
  { name: "Bahasa Inggris", offset: -90, refScore: 350, color: "#8B5CF6" },
  { name: "Mapel Pendukung 1", offset: 45, refScore: 525, color: "#14B8A6" },
  { name: "Mapel Pendukung 2", offset: -15, refScore: 410, color: "#F59E0B" },
] as const;

function parseDecimal(raw: string): number | null {
  const normalized = raw.trim().replace(",", ".");
  if (normalized === "") return null;
  const num = Number(normalized);
  return Number.isFinite(num) ? num : null;
}

function evaluateTka800(
  rapor: number | null,
  tka: number | null,
  competition: SchoolCompetition,
) {
  if (
    rapor === null ||
    tka === null ||
    rapor < 0 ||
    rapor > 100 ||
    tka < TKA_MIN ||
    tka > TKA_MAX
  ) {
    return null;
  }

  const normalizedTka = Number((tka / 8).toFixed(1));
  const gap = Number((rapor - normalizedTka).toFixed(1));
  const adjustment = competition === "tinggi" ? 5 : competition === "sedang" ? 3 : 0;
  const adjustedGap = Number((Math.max(0, gap) + adjustment).toFixed(1));
  const status: "strong" | "caution" | "risk" =
    adjustedGap <= 5 ? "strong" : adjustedGap <= 15 ? "caution" : "risk";

  const bandMin = Math.max(TKA_MIN, Math.round(rapor * 8 - 80));
  const bandMax = Math.min(TKA_MAX, Math.round(rapor * 8 + 40));

  return { gap, adjustment, adjustedGap, bandMin, bandMax, status };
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

  const result = evaluateTka800(
    validRapor ? raporNum : null,
    validTka ? tkaNum : null,
    competition,
  );
  const completeSemesters = semesterAverages(data.subjects).every((v) => v !== null);

  const compareData =
    result && raporNum !== null && tkaNum !== null
      ? [
          { name: "Rapor (×8 acuan)", nilai: Math.round(raporNum * 8), color: "#10B981" },
          { name: "Skor TKA (0–800)", nilai: Math.round(tkaNum), color: "#0EA5E9" },
        ]
      : [];

  return (
    <div className="space-y-5">
      <PageHeader
        title="📐 Rasionalisasi TKA & Rapor"
        desc="Kesimpulan status, posisi mapel skala 0–800, dan langkah tindak lanjut."
      />

      <div className="rounded-2xl border border-sky-200 bg-sky-50/80 p-4 text-sm text-sky-950">
        <strong>ℹ️ Simulasi belajar, bukan validasi resmi.</strong> Rapor memakai skala 0–100 dan
        TKA memakai skala 0–800 untuk membantu memetakan prioritas latihan.
      </div>

      {result && raporNum !== null && tkaNum !== null ? (
        <section className="card-surface overflow-hidden p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-foreground">
                Kesimpulan untuk seluruh rapor
              </h2>
              <p className="text-xs text-muted-foreground">
                Rata-rata rapor dibandingkan dengan skor TKA skala 0–800 untuk gambaran awal.
              </p>
            </div>
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary">
              Skala TKA 0–800
            </span>
          </div>

          <div className="mt-4 grid gap-4 rounded-2xl bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#0EA5E9] p-5 text-white md:grid-cols-[minmax(0,1.4fr)_auto_auto_auto] md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-100">
                Hasil validasi rapor dengan TKA
              </p>
              <p className="mt-1 text-2xl font-extrabold sm:text-3xl" data-testid="tka-status">
                {result.status === "strong"
                  ? "Tervalidasi"
                  : result.status === "caution"
                    ? "Hampir tervalidasi"
                    : "Perlu perhatian"}
              </p>
            </div>

            <div className="rounded-2xl bg-amber-300 px-4 py-3 text-center text-amber-950">
              <p className="text-2xl font-extrabold tabular-nums">{raporNum}</p>
              <p className="text-[11px] font-bold">Rata-rata rapor</p>
            </div>

            <div className="rounded-2xl bg-emerald-300 px-4 py-3 text-center text-emerald-950">
              <p className="text-2xl font-extrabold tabular-nums">{tkaNum}</p>
              <p className="text-[11px] font-bold">Skor TKA (0–800)</p>
            </div>

            <div className="text-left md:text-right">
              <p className="text-[11px] font-semibold text-sky-100">Rentang acuan</p>
              <p className="text-xl font-extrabold tabular-nums">
                {result.bandMin}–{result.bandMax}
              </p>
            </div>
          </div>
        </section>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title="📝 Nilai & konteks sekolah"
          desc="1. Rapor sem 1–5 · 2. Skor TKA (0–800) · 3. Keketatan sekolah."
        >
          <div className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="rapor-average" className="text-sm font-semibold">
                Rata-rata rapor semester 1–5
              </label>
              <Input
                id="rapor-average"
                type="text"
                inputMode="decimal"
                placeholder="Skala 0–100"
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
                  Belum semua semester terisi; rata-rata hanya memakai nilai yang tersedia.
                </p>
              )}
              <Button
                variant="outline"
                size="sm"
                className="rounded-full"
                disabled={trackerAverage === null}
                onClick={() => setManualRapor(null)}
              >
                Gunakan rapor dari tracker
              </Button>
              {trackerAverage === null && (
                <p className="text-xs text-muted-foreground">
                  Belum ada nilai tracker. Isi manual atau{" "}
                  <Link to="/snbp" className="underline">
                    lengkapi SNBP Tracker
                  </Link>
                  .
                </p>
              )}
              {rapor !== "" && !validRapor && (
                <p className="text-xs text-destructive" role="alert">
                  Nilai rapor harus antara 0 dan 100.
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="tka-score" className="text-sm font-semibold">
                Estimasi / hasil skor TKA (0–800)
              </label>
              <Input
                id="tka-score"
                type="text"
                inputMode="decimal"
                placeholder="Skala 0–800"
                value={tka}
                onChange={(e) => setTka(e.target.value)}
              />
              {tka !== "" && !validTka && (
                <p className="text-xs text-destructive" role="alert">
                  Skor TKA harus antara 0 dan 800.
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="school-competition" className="text-sm font-semibold">
                Tingkat keketatan sekolah
              </label>
              <Select
                value={competition}
                onValueChange={(value) => {
                  if (value === "rendah" || value === "sedang" || value === "tinggi")
                    setCompetition(value);
                }}
              >
                <SelectTrigger id="school-competition">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rendah">Rendah — penyesuaian +0</SelectItem>
                  <SelectItem value="sedang">Sedang — penyesuaian +3</SelectItem>
                  <SelectItem value="tinggi">Tinggi — penyesuaian +5</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Penilaian pribadi tentang persaingan akademik di sekolah, bukan kategori resmi.
              </p>
            </div>
          </div>
        </Panel>

        <Panel title="📊 Indikator simulasi" desc="Posisi nilai & langkah berikutnya.">
          <div className="space-y-4" aria-live="polite" aria-atomic="true">
            {result && raporNum !== null && tkaNum !== null ? (
              <>
                <div className="grid grid-cols-3 gap-2" aria-hidden="true">
                  {(["strong", "caution", "risk"] as const).map((level) => (
                    <div
                      key={level}
                      className={cn(
                        "h-2.5 rounded-full bg-muted transition-colors",
                        result.status === level &&
                          (level === "strong"
                            ? "bg-emerald-500"
                            : level === "caution"
                              ? "bg-amber-400"
                              : "bg-rose-500"),
                      )}
                    />
                  ))}
                </div>

                <div className="rounded-2xl border border-border bg-white p-3">
                  <p className="mb-2 text-xs font-bold text-muted-foreground">
                    Perbandingan Acuan Rapor vs Skor TKA (0–800)
                  </p>
                  <div className="h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={compareData}
                        margin={{ top: 18, right: 16, left: -12, bottom: 0 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="var(--border)"
                          strokeOpacity={0.5}
                          vertical={false}
                        />
                        <XAxis
                          dataKey="name"
                          tick={{ fontSize: 12, fontWeight: 600 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          domain={[0, 800]}
                          tick={{ fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip contentStyle={{ borderRadius: 12, borderColor: "var(--border)" }} />
                        <Bar
                          isAnimationActive={false}
                          dataKey="nilai"
                          radius={[8, 8, 0, 0]}
                          barSize={48}
                        >
                          {compareData.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                          <LabelList
                            dataKey="nilai"
                            position="top"
                            style={{ fontSize: 12, fontWeight: 800, fill: "var(--foreground)" }}
                          />
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-3.5">
                    <p className="text-xs font-semibold text-sky-800">Selisih acuan</p>
                    <p className="mt-1 text-2xl font-extrabold tabular-nums text-sky-700">
                      {result.gap} poin
                    </p>
                  </div>
                  <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3.5">
                    <p className="text-xs font-semibold text-indigo-800">Zona prioritas</p>
                    <p className="mt-1 text-2xl font-extrabold tabular-nums text-indigo-700">
                      {result.adjustedGap} poin
                    </p>
                  </div>
                </div>

                <div className="space-y-2 rounded-2xl border border-border bg-card p-3.5">
                  <p className="text-xs font-extrabold text-foreground">Posisi tiap mapel (0–800)</p>
                  {MAPEL_BARS.map((m) => {
                    const est = Math.max(
                      TKA_MIN,
                      Math.min(TKA_MAX, Math.round(tkaNum + m.offset)),
                    );
                    const pct = (est / TKA_MAX) * 100;
                    return (
                      <div key={m.name} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-foreground">{m.name}</span>
                          <span className="tabular-nums text-muted-foreground">
                            ~{est} · ref {m.refScore}
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${pct}%`, backgroundColor: m.color }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-2xl bg-amber-50/90 p-3.5 text-xs text-amber-950">
                  <p className="flex items-center gap-1.5 font-extrabold">
                    <CheckCircle2 className="size-4 text-amber-700" /> Langkah berikutnya
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4">
                    <li>Pastikan angka rapor di PDSS sesuai dengan tracker.</li>
                    <li>Bandingkan target prodi di Analisis PTN & cek kuota sekolah.</li>
                    <li>Tetap siapkan latihan SNBT di Skuling sebagai cadangan.</li>
                  </ul>
                </div>
              </>
            ) : (
              <EmptyState
                icon={<ShieldCheck />}
                title="Lengkapi nilai untuk melihat indikator"
                desc="Isi rapor (0–100) dan skor TKA (0–800). Hasil akan muncul otomatis."
              />
            )}
          </div>
        </Panel>
      </div>

      <TkaPracticeCTA />
    </div>
  );
}
