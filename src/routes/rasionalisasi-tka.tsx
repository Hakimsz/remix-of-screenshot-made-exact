import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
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
  tkaValidation,
  type SchoolCompetition,
} from "@/lib/calc";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/rasionalisasi-tka")({
  head: () => ({
    meta: [
      { title: "Rasionalisasi TKA & Rapor — Sobat PTN" },
      {
        name: "description",
        content:
          "Bandingkan rata-rata rapor semester 1–5 dengan skor TKA melalui simulasi transparan untuk menyusun strategi belajar.",
      },
      { property: "og:title", content: "Rasionalisasi TKA & Rapor — Sobat PTN" },
      {
        property: "og:description",
        content: "Simulasi perbandingan rapor dan TKA, lengkap dengan saran belajar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TkaValidationPage,
});

function TkaValidationPage() {
  const { data } = useStore();
  const trackerAverage = overallRaporAverage(data.subjects);
  const [manualRapor, setManualRapor] = useState<string | null>(null);
  const [tka, setTka] = useState("");
  const [competition, setCompetition] = useState<SchoolCompetition>("rendah");
  const rapor = manualRapor ?? (trackerAverage === null ? "" : String(trackerAverage));
  const result = tkaValidation(
    rapor === "" ? null : Number(rapor),
    tka === "" ? null : Number(tka),
    competition,
  );
  const status = result?.status;
  const completeSemesters = semesterAverages(data.subjects).every((value) => value !== null);
  const validScore = (text: string) =>
    text !== "" && Number.isFinite(Number(text)) && Number(text) >= 0 && Number(text) <= 100;
  return (
    <div className="space-y-5">
      <PageHeader
        title="Rasionalisasi TKA & Rapor"
        desc="Bandingkan nilai, temukan prioritas belajar, dan susun strategi yang realistis."
      />
      <div className="rounded-2xl border border-highlight/30 bg-highlight/10 p-4 text-sm text-primary">
        <strong>Simulasi belajar, bukan validasi resmi.</strong> Rapor dan TKA mengukur hal berbeda.
        Label di bawah bukan bukti inflasi nilai, rumus SNPMB, atau prediksi kelulusan.
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title="Nilai & konteks sekolah"
          desc="Gunakan nilai sebenarnya atau estimasi untuk latihan."
        >
          <div className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="rapor-average" className="text-sm font-semibold">
                Rata-rata rapor semester 1–5
              </label>
              <Input
                id="rapor-average"
                type="number"
                inputMode="decimal"
                min={0}
                max={100}
                step="any"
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
              {rapor !== "" && !validScore(rapor) && (
                <p className="text-xs text-destructive" role="alert">
                  Nilai rapor harus antara 0 dan 100.
                </p>
              )}
            </div>
            <div className="space-y-2">
              <label htmlFor="tka-score" className="text-sm font-semibold">
                Estimasi / hasil skor TKA
              </label>
              <Input
                id="tka-score"
                type="number"
                inputMode="decimal"
                min={0}
                max={100}
                step="any"
                placeholder="Skala 0–100"
                value={tka}
                onChange={(e) => setTka(e.target.value)}
              />
              {tka !== "" && !validScore(tka) && (
                <p className="text-xs text-destructive" role="alert">
                  Skor TKA harus antara 0 dan 100.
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
        <Panel title="Indikator simulasi" desc="Evaluasi keselarasan nilai, bukan peluang lolos.">
          <div className="space-y-4" aria-live="polite" aria-atomic="true">
            {result ? (
              <>
                <div className="grid grid-cols-3 gap-2" aria-hidden="true">
                  {["strong", "caution", "risk"].map((level) => (
                    <div
                      key={level}
                      className={cn(
                        "h-2 rounded-full bg-muted",
                        status === level &&
                          (level === "strong"
                            ? "bg-success"
                            : level === "caution"
                              ? "bg-cta"
                              : "bg-destructive"),
                      )}
                    />
                  ))}
                </div>
                <div
                  className={cn(
                    "rounded-2xl border p-5",
                    status === "strong"
                      ? "border-success/30 bg-success/10"
                      : status === "caution"
                        ? "border-cta/60 bg-cta/15"
                        : "border-destructive/30 bg-destructive/10",
                  )}
                >
                  <p className="text-lg font-extrabold text-primary" data-testid="tka-status">
                    {status === "strong"
                      ? "Tervalidasi Kuat"
                      : status === "caution"
                        ? "Perlu Waspada Inflasi Nilai"
                        : "Risiko Tinggi"}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Label heuristik simulasi, bukan kesimpulan tentang sekolahmu.
                  </p>
                  <p className="mt-4 text-sm leading-relaxed">
                    {status === "strong"
                      ? "Nilai relatif selaras dalam simulasi ini. Jaga konsistensi rapor, lanjutkan latihan TKA berwaktu, dan evaluasi kesalahan setiap tryout SNBT."
                      : status === "caution"
                        ? "Ada selisih yang perlu ditinjau. Petakan materi yang belum dikuasai, ulangi konsep dasar, dan cek apakah skor TKA berasal dari latihan dengan kondisi yang sebanding."
                        : "Selisih cukup besar dalam simulasi ini. Prioritaskan pemahaman konsep dan latihan bertahap, diskusikan evaluasi rapor dengan guru, serta siapkan jalur SNBT tanpa menyerah pada SNBP."}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-muted p-3">
                    <p className="text-xs text-muted-foreground">Selisih rapor − TKA</p>
                    <p className="mt-1 text-xl font-extrabold text-primary">{result.gap} poin</p>
                  </div>
                  <div className="rounded-xl bg-muted p-3">
                    <p className="text-xs text-muted-foreground">Selisih disesuaikan</p>
                    <p className="mt-1 text-xl font-extrabold text-primary">
                      {result.adjustedGap} poin
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <EmptyState
                icon={<ShieldCheck />}
                title="Lengkapi nilai untuk melihat indikator"
                desc="Isi rapor dan skor TKA skala 0–100. Hasil akan muncul otomatis."
              />
            )}
            <div className="rounded-xl border border-border p-3 text-xs leading-relaxed text-muted-foreground">
              <p className="mb-1 font-bold text-foreground">Rumus simulasi terbuka</p>
              <p>
                Selisih disesuaikan = maks(0, rapor − TKA) + penyesuaian keketatan (rendah 0, sedang
                3, tinggi 5), dibulatkan 1 desimal.
              </p>
              <p className="mt-2">
                ≤5: Tervalidasi Kuat · &gt;5–15: Perlu Waspada Inflasi Nilai · &gt;15: Risiko
                Tinggi. Batas ini adalah asumsi latihan Sobat PTN, bukan standar resmi TKA.
              </p>
            </div>
          </div>
        </Panel>
      </div>
      <TkaPracticeCTA />
    </div>
  );
}
