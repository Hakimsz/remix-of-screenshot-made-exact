import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { ChartNoAxesCombined } from "lucide-react";
import { PageHeader, Panel, EmptyState } from "@/components/page-bits";
import { SkulingCTA, SkulingCode } from "@/components/skuling";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { CAMPUSES, CAMPUS_DISCLAIMER } from "@/lib/campus-data";
import {
  overallRaporAverage,
  semesterAverages,
  latestTryout,
  snbpChance,
  snbpChoiceOrder,
  snbtGapAnalysis,
  type Achievement,
  type Accreditation,
  type AlumniTrack,
  type SnbpZone,
} from "@/lib/calc";
import { useStore } from "@/lib/store";
import { SUBTESTS } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/analisis-ptn")({
  validateSearch: z.object({ tab: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Analisis PTN — Rasionalisasi SNBP & SNBT | Sobat PTN" },
      {
        name: "description",
        content:
          "Simulasikan peluang SNBP, urutkan pilihan prodi, dan evaluasi gap SNBT dari rapor serta tryout terakhir.",
      },
      { property: "og:title", content: "Analisis PTN — Sobat PTN" },
      {
        property: "og:description",
        content: "Simulasi SNBP dan evaluasi gap SNBT untuk strategi persiapan PTN.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AnalysisPage,
});

const PTNS = CAMPUSES.filter((c) => c.type === "PTN");
const ZONES: Record<SnbpZone, string> = {
  hijau: "Zona Hijau",
  aman: "Zona Aman",
  waspada: "Zona Waspada",
};
const ZONE_EMOJI: Record<SnbpZone, string> = {
  hijau: "✅",
  aman: "👍",
  waspada: "⚠️",
};
const numberScore = (s: string) => (s.trim() === "" ? null : Number(s));

function AnalysisPage() {
  const { data } = useStore();
  const { tab } = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeTab = tab === "snbt" ? "snbt" : "snbp";
  const [campusId, setCampusId] = useState("ui");
  const [majorName, setMajorName] = useState("Ilmu Hukum");
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [achievement, setAchievement] = useState<Achievement>("none");
  const [accreditation, setAccreditation] = useState<Accreditation>("A");
  const [alumni, setAlumni] = useState<AlumniTrack>("belum");
  const campus = PTNS.find((c) => c.id === campusId) ?? PTNS[0];
  const major = campus?.majors.find((m) => m.name === majorName) ?? campus?.majors[0];
  const rapor = overallRaporAverage(data.subjects);
  const input = {
    rapor,
    pendukung: [numberScore(p1), numberScore(p2)] as [number | null, number | null],
    achievement,
    accreditation,
    alumni,
  };
  const result = major ? snbpChance({ ...input, target: major.rapor }) : null;
  const latest = latestTryout(data.tryouts);
  const snbt = major ? snbtGapAnalysis(latest, major.snbt) : null;
  const options = PTNS.flatMap((c) =>
    c.majors.flatMap((m) => {
      const r = snbpChance({ ...input, target: m.rapor });
      return r
        ? [
            {
              id: `${c.id}:${m.name}`,
              campusId: c.id,
              label: `${c.short} — ${m.name}`,
              estimate: m.rapor,
              chance: r.chance,
              zone: r.zone,
            },
          ]
        : [];
    }),
  );
  const chosen = options.find((o) => o.id === `${campus?.id}:${major?.name}`);
  const order = chosen ? snbpChoiceOrder(chosen, options) : null;

  return (
    <div className="space-y-5">
      <PageHeader
        title="📊 Analisis PTN"
        desc="Rasionalisasi SNBP & SNBT: kenali posisi, susun pilihan, arahkan latihanmu."
      />
      <div className="rounded-2xl border border-sky-200 bg-sky-50/80 p-4 text-sm text-sky-950">
        <strong>ℹ️ Simulasi, bukan prediksi kelulusan.</strong> Persentase adalah indikator
        heuristik Sobat PTN, bukan probabilitas statistik atau rumus resmi SNPMB.{" "}
        {CAMPUS_DISCLAIMER}
      </div>
      <Panel title="🎯 PTN & jurusan tujuan" desc="Pilihan ini dipakai oleh kedua tab analisis.">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="analysis-campus" className="text-sm font-semibold">
              Pilih PTN
            </label>
            <Select
              value={campusId}
              onValueChange={(v) => {
                setCampusId(v);
                setMajorName(PTNS.find((c) => c.id === v)?.majors[0]?.name ?? "");
              }}
            >
              <SelectTrigger id="analysis-campus">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PTNS.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name} ({c.short})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <label htmlFor="analysis-major" className="text-sm font-semibold">
              Pilih jurusan
            </label>
            <Select value={major?.name ?? ""} onValueChange={setMajorName}>
              <SelectTrigger id="analysis-major">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {campus?.majors.map((m) => (
                  <SelectItem key={m.name} value={m.name}>
                    {m.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
            🧮 Estimasi rapor aman: {major?.rapor}
          </span>
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800">
            📈 Estimasi skor aman SNBT: {major?.snbt}
          </span>
        </div>
      </Panel>
      <Tabs
        value={activeTab}
        onValueChange={(v) =>
          void navigate({ to: ".", search: (prev) => ({ ...prev, tab: v }), replace: true })
        }
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="snbp">🧮 Analisis SNBP</TabsTrigger>
          <TabsTrigger value="snbt">📈 Analisis SNBT</TabsTrigger>
        </TabsList>
        <TabsContent value="snbp" className="mt-5 space-y-5">
          <div className="grid gap-5 xl:grid-cols-2">
            <Panel title="📝 Rapor & konteks sekolah">
              <div className="space-y-4">
                <div className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-4">
                  <p className="text-xs font-semibold text-emerald-800">
                    Rata-rata rapor dari SNBP Tracker
                  </p>
                  <p
                    className="mt-0.5 text-3xl font-extrabold tabular-nums text-emerald-700"
                    data-testid="analysis-rapor"
                  >
                    {rapor ?? "—"}
                  </p>
                  <p className="mt-1 text-xs text-emerald-900/75">
                    {data.isDemo
                      ? "Sumber: data contoh, bukan nilai pribadimu."
                      : "Sumber: nilai yang sudah kamu isi."}{" "}
                    {!semesterAverages(data.subjects).every((v) => v !== null) &&
                      "Belum semua semester terisi."}
                  </p>
                  <Link
                    to="/snbp"
                    className="mt-2 inline-block text-xs font-bold text-emerald-700 underline"
                  >
                    Lengkapi rapor di tracker →
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: "p1", name: "Nilai Mapel Pendukung 1", value: p1, setter: setP1 },
                    { id: "p2", name: "Nilai Mapel Pendukung 2", value: p2, setter: setP2 },
                  ].map((field) => (
                    <div key={field.id} className="space-y-2">
                      <label htmlFor={field.id} className="text-sm font-semibold">
                        {field.name}
                      </label>
                      <Input
                        id={field.id}
                        type="number"
                        min={0}
                        max={100}
                        step="any"
                        placeholder="0–100"
                        value={field.value}
                        onChange={(e) => field.setter(e.target.value)}
                      />
                      {field.value !== "" &&
                        (!Number.isFinite(Number(field.value)) ||
                          Number(field.value) < 0 ||
                          Number(field.value) > 100) && (
                          <p role="alert" className="text-xs text-destructive">
                            Nilai harus 0–100.
                          </p>
                        )}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  Masukkan rata-rata semester 1–5 untuk masing-masing mapel pendukung yang sesuai
                  prodi; konfirmasikan mapelnya dengan guru BK.
                </p>
                <div className="space-y-2">
                  <label htmlFor="achievement" className="text-sm font-semibold">
                    Prestasi tertinggi
                  </label>
                  <Select
                    value={achievement}
                    onValueChange={(v) => {
                      if (v === "none" || v === "kab" || v === "prov" || v === "nasional")
                        setAchievement(v);
                    }}
                  >
                    <SelectTrigger id="achievement">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Tidak Ada (+0)</SelectItem>
                      <SelectItem value="kab">Kabupaten / Kota (+3)</SelectItem>
                      <SelectItem value="prov">Provinsi (+6)</SelectItem>
                      <SelectItem value="nasional">Nasional (+10)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="analysis-accreditation" className="text-sm font-semibold">
                    Akreditasi sekolah
                  </label>
                  <Select
                    value={accreditation}
                    onValueChange={(v) => {
                      if (v === "A" || v === "B" || v === "C") setAccreditation(v);
                    }}
                  >
                    <SelectTrigger id="analysis-accreditation">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A">A (+3)</SelectItem>
                      <SelectItem value="B">B (+0)</SelectItem>
                      <SelectItem value="C">C / Lainnya (−5)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="alumni" className="text-sm font-semibold">
                    Jejak alumni di PTN tujuan
                  </label>
                  <Select
                    value={alumni}
                    onValueChange={(v) => {
                      if (v === "baik" || v === "belum" || v === "buruk") setAlumni(v);
                    }}
                  >
                    <SelectTrigger id="alumni">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="baik">Baik — ada alumni berprestasi (+5)</SelectItem>
                      <SelectItem value="belum">Belum ada / tidak tahu (+0)</SelectItem>
                      <SelectItem value="buruk">
                        Kurang baik — menurut info sekolah (−10)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Konteks latihan berdasarkan info sekolah, bukan penilaian resmi terhadap
                    alumnimu.
                  </p>
                </div>
              </div>
            </Panel>
            <Panel title="✨ Hasil simulasi SNBP">
              <div className="space-y-4" aria-live="polite">
                {result ? (
                  <>
                    <div
                      className={cn(
                        "rounded-2xl border p-5 shadow-xs",
                        result.zone === "hijau"
                          ? "border-emerald-300 bg-gradient-to-br from-emerald-50 to-teal-50"
                          : result.zone === "aman"
                            ? "border-sky-300 bg-gradient-to-br from-sky-50 to-indigo-50"
                            : "border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold",
                            result.zone === "hijau"
                              ? "bg-emerald-200/80 text-emerald-900"
                              : result.zone === "aman"
                                ? "bg-sky-200/80 text-sky-900"
                                : "bg-amber-200/80 text-amber-950",
                          )}
                        >
                          <span aria-hidden="true">{ZONE_EMOJI[result.zone]}</span>
                          <span data-testid="snbp-zone">{ZONES[result.zone]}</span>
                        </span>
                      </div>
                      <p
                        className={cn(
                          "mt-3 text-5xl font-extrabold tabular-nums",
                          result.zone === "hijau"
                            ? "text-emerald-700"
                            : result.zone === "aman"
                              ? "text-indigo-700"
                              : "text-amber-700",
                        )}
                        data-testid="snbp-chance"
                      >
                        {result.chance}%
                      </p>
                      <p className="mb-3 mt-1 text-xs text-muted-foreground">
                        Persentase peluang simulasi — bukan jaminan lolos.
                      </p>
                      <Progress
                        value={result.chance}
                        className="h-3"
                        aria-label="Persentase peluang simulasi SNBP"
                      />
                      <p className="mt-3 text-sm leading-relaxed">
                        {result.zone === "hijau"
                          ? "Profilmu kuat dalam simulasi. Tetap cek syarat eligible dan jaga konsistensi."
                          : result.zone === "aman"
                            ? "Target cukup seimbang dalam simulasi. Pilih cadangan yang lebih konservatif."
                            : "Target masih menantang. Pertimbangkan prodi yang lebih realistis dan siapkan SNBT."}
                      </p>
                    </div>
                    {order && (
                      <div className="space-y-3">
                        <h3 className="font-bold">🧭 Saran urutan pilihan</h3>
                        {[
                          { n: 1, o: order.first },
                          { n: 2, o: order.second },
                        ].map(({ n, o }) => (
                          <div
                            key={n}
                            className="flex items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/40 p-3.5"
                          >
                            <div className="min-w-0">
                              <span className="inline-flex rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
                                Pilihan {n}
                              </span>
                              <p className="mt-1 truncate font-bold text-foreground">
                                {o?.label ?? "Belum ada alternatif di katalog"}
                              </p>
                            </div>
                            {o && (
                              <div className="shrink-0 text-right">
                                <p className="text-lg font-extrabold tabular-nums text-indigo-700">
                                  {o.chance}%
                                </p>
                                <p className="text-[11px] font-semibold text-muted-foreground">
                                  {ZONES[o.zone]}
                                </p>
                              </div>
                            )}
                          </div>
                        ))}
                        <p className="text-xs text-muted-foreground">
                          {order.replaced
                            ? "Prodi tujuan masih Waspada; Pilihan 1 diganti alternatif yang lebih realistis."
                            : "Pilihan 1 mempertahankan prodi tujuanmu."}{" "}
                          Pilihan 2 mengutamakan alternatif Hijau dengan estimasi lebih rendah/sama;
                          bila tidak ada, memakai indikator tertinggi. Rekomendasi otomatis ini bisa
                          berbeda minatmu: cek kesesuaian jurusan, lokasi/provinsi dan aturan
                          pilihan SNBP terkini dengan guru BK.
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <EmptyState
                    icon={<ChartNoAxesCombined />}
                    title="Lengkapi rapor dan 2 mapel pendukung"
                    desc="Hasil muncul otomatis setelah nilai valid (0–100) tersedia."
                  />
                )}
                <div className="rounded-xl bg-muted p-3 text-xs leading-relaxed text-muted-foreground">
                  <strong className="text-foreground">Rumus simulasi terbuka</strong>
                  <p className="mt-1">
                    50 + 6 × (rapor − estimasi) + 2 × (rata-rata pendukung − estimasi) + prestasi +
                    akreditasi + alumni. Dibulatkan dan dibatasi 5–95%.
                  </p>
                  <p className="mt-2">
                    Prestasi: 0/3/6/10 · Akreditasi: A +3, B 0, lainnya −5 · Alumni: baik +5,
                    belum/tidak tahu 0, kurang baik −10. Hijau ≥70% · Aman 50–69% · Waspada &lt;50%.
                  </p>
                  <p className="mt-2">
                    Bobot dan batas adalah asumsi latihan, bukan standar resmi. Eligible, kuota,
                    portofolio dan jumlah pesaing tidak dihitung.
                  </p>
                </div>
              </div>
            </Panel>
          </div>
        </TabsContent>
        <TabsContent value="snbt" className="mt-5">
          <Panel
            title="🎯 Gap SNBT & prioritas latihan"
            desc={
              latest
                ? `${latest.name} · ${latest.date}${data.isDemo ? " · data contoh" : ""}`
                : "Sumber: tryout terakhir di SNBT Tracker."
            }
          >
            {snbt ? (
              <div className="space-y-5">
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
                    <p className="text-xs font-semibold text-indigo-800">Skor TO terakhir</p>
                    <p className="mt-1 text-3xl font-extrabold tabular-nums text-indigo-700">
                      {snbt.average}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-violet-100 bg-violet-50/70 p-4">
                    <p className="text-xs font-semibold text-violet-800">Estimasi skor aman</p>
                    <p className="mt-1 text-3xl font-extrabold tabular-nums text-violet-700">
                      {major?.snbt}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "rounded-2xl border p-4",
                      snbt.safe
                        ? "border-emerald-200 bg-emerald-50/80"
                        : "border-rose-200 bg-rose-50/80",
                    )}
                  >
                    <p
                      className={cn(
                        "text-xs font-semibold",
                        snbt.safe ? "text-emerald-800" : "text-rose-800",
                      )}
                    >
                      {snbt.safe ? "✅ Gap terpenuhi" : "🚨 Kurang ke target"}
                    </p>
                    <p
                      className={cn(
                        "mt-1 text-3xl font-extrabold tabular-nums",
                        snbt.safe ? "text-emerald-700" : "text-rose-700",
                      )}
                    >
                      {snbt.gap} poin
                    </p>
                  </div>
                </div>
                <p className="text-sm font-semibold">
                  {snbt.safe
                    ? "🎉 Skor rata-rata sudah mencapai estimasi. Jaga performa; hasil ini bukan jaminan kelulusan."
                    : "💪 Fokus naikkan skor secara bertahap. Gap = estimasi skor aman − rata-rata TO terakhir."}
                </p>
                <h3 className="font-bold">🔥 Subtes prioritas</h3>
                {snbt.priorities.length ? (
                  <ul className="grid gap-3 md:grid-cols-3">
                    {snbt.priorities.map((s) => {
                      const pct = Math.min(100, Math.round((s.score / (major?.snbt || 1000)) * 100));
                      return (
                        <li
                          key={s.id}
                          className="rounded-2xl border border-rose-100 bg-rose-50/30 p-4"
                        >
                          <p className="text-xs font-bold text-rose-700">
                            {s.id} · {SUBTESTS[s.id].name}
                          </p>
                          <p className="mt-2 text-2xl font-extrabold tabular-nums text-foreground">
                            {s.score}{" "}
                            <span className="text-xs font-normal text-muted-foreground">
                              / 1000
                            </span>
                          </p>
                          <Progress value={pct} className="mt-2 h-2" />
                          <p className="mt-2 text-xs font-semibold text-rose-700">
                            Patokan latihan: naik {s.need} poin ke {major?.snbt}.
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                            {SUBTESTS[s.id].tip}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="text-sm text-emerald-700 font-semibold">
                    ✅ Semua subtes mencapai patokan latihan. Pertahankan konsistensi dan latihan
                    berwaktu.
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  Prioritas = subtes TO terakhir dengan selisih terbesar ke patokan. Estimasi prodi
                  adalah rata-rata keseluruhan, bukan syarat minimum tiap subtes.
                </p>
                <Link to="/snbt" className="inline-block text-sm font-bold text-primary underline">
                  Kelola tryout di SNBT Tracker →
                </Link>
              </div>
            ) : (
              <EmptyState
                icon={<ChartNoAxesCombined />}
                title="Belum ada tryout"
                desc="Masukkan skor tujuh subtes untuk membandingkan hasil dengan target."
                action={
                  <Link to="/snbt" className="font-bold text-primary underline">
                    Input tryout
                  </Link>
                }
              />
            )}
          </Panel>
        </TabsContent>
      </Tabs>
      <SkulingCTA>
        Maksimalkan persiapanmu lewat Tryout Skuling. Evaluasi hasil, perkuat subtes prioritas, dan
        gunakan kode <SkulingCode /> untuk diskon <strong>10%</strong>.
      </SkulingCTA>
    </div>
  );
}
