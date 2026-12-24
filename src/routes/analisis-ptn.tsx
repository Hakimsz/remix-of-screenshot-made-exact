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
        title="Analisis PTN"
        desc="Rasionalisasi SNBP & SNBT: kenali posisi, susun pilihan, arahkan latihanmu."
      />
      <div className="rounded-2xl border border-highlight/30 bg-highlight/10 p-4 text-sm text-primary">
        <strong>Simulasi, bukan prediksi kelulusan.</strong> Persentase adalah indikator heuristik
        Sobat PTN, bukan probabilitas statistik atau rumus resmi SNPMB. {CAMPUS_DISCLAIMER}
      </div>
      <Panel title="PTN & jurusan tujuan" desc="Pilihan ini dipakai oleh kedua tab analisis.">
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
        <p className="mt-3 text-xs text-muted-foreground">
          Estimasi rapor aman: {major?.rapor} · Estimasi skor aman SNBT: {major?.snbt}
        </p>
      </Panel>
      <Tabs
        value={activeTab}
        onValueChange={(v) =>
          void navigate({ to: ".", search: (prev) => ({ ...prev, tab: v }), replace: true })
        }
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="snbp">Analisis SNBP</TabsTrigger>
          <TabsTrigger value="snbt">Analisis SNBT</TabsTrigger>
        </TabsList>
        <TabsContent value="snbp" className="mt-5 space-y-5">
          <div className="grid gap-5 xl:grid-cols-2">
            <Panel title="Rapor & konteks sekolah">
              <div className="space-y-4">
                <div className="rounded-xl bg-accent p-3">
                  <p className="text-xs text-muted-foreground">Rata-rata rapor dari SNBP Tracker</p>
                  <p className="text-2xl font-extrabold text-primary" data-testid="analysis-rapor">
                    {rapor ?? "—"}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {data.isDemo
                      ? "Sumber: data contoh, bukan nilai pribadimu."
                      : "Sumber: nilai yang sudah kamu isi."}{" "}
                    {!semesterAverages(data.subjects).every((v) => v !== null) &&
                      "Belum semua semester terisi."}
                  </p>
                  <Link
                    to="/snbp"
                    className="mt-2 inline-block text-xs font-bold text-primary underline"
                  >
                    Lengkapi rapor di tracker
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
            <Panel title="Hasil simulasi SNBP">
              <div className="space-y-4" aria-live="polite">
                {result ? (
                  <>
                    <div
                      className={cn(
                        "rounded-2xl border p-5",
                        result.zone === "hijau"
                          ? "border-success/30 bg-success/10"
                          : result.zone === "aman"
                            ? "border-highlight/30 bg-highlight/10"
                            : "border-cta/60 bg-cta/15",
                      )}
                    >
                      <p className="text-sm font-bold text-primary" data-testid="snbp-zone">
                        {ZONES[result.zone]}
                      </p>
                      <p
                        className="mt-2 text-4xl font-extrabold text-primary"
                        data-testid="snbp-chance"
                      >
                        {result.chance}%
                      </p>
                      <p className="mb-3 mt-1 text-xs text-muted-foreground">
                        Persentase peluang simulasi — bukan jaminan lolos.
                      </p>
                      <Progress
                        value={result.chance}
                        aria-label="Persentase peluang simulasi SNBP"
                      />
                      <p className="mt-3 text-sm">
                        {result.zone === "hijau"
                          ? "Profilmu kuat dalam simulasi. Tetap cek syarat eligible dan jaga konsistensi."
                          : result.zone === "aman"
                            ? "Target cukup seimbang dalam simulasi. Pilih cadangan yang lebih konservatif."
                            : "Target masih menantang. Pertimbangkan prodi yang lebih realistis dan siapkan SNBT."}
                      </p>
                    </div>
                    {order && (
                      <div className="space-y-3">
                        <h3 className="font-bold">Saran urutan pilihan</h3>
                        {[
                          { n: 1, o: order.first },
                          { n: 2, o: order.second },
                        ].map(({ n, o }) => (
                          <div key={n} className="rounded-xl border border-border p-3">
                            <p className="text-xs font-bold text-primary">Pilihan {n}</p>
                            <p className="mt-1 font-semibold">
                              {o?.label ?? "Belum ada alternatif di katalog"}
                            </p>
                            {o && (
                              <p className="mt-1 text-xs text-muted-foreground">
                                {o.chance}% simulasi · {ZONES[o.zone]}
                              </p>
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
            title="Gap SNBT & prioritas latihan"
            desc={
              latest
                ? `${latest.name} · ${latest.date}${data.isDemo ? " · data contoh" : ""}`
                : "Sumber: tryout terakhir di SNBT Tracker."
            }
          >
            {snbt ? (
              <div className="space-y-5">
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    { label: "Skor TO terakhir", value: snbt.average },
                    { label: "Estimasi skor aman", value: major?.snbt },
                    {
                      label: snbt.safe ? "Gap terpenuhi" : "Kurang ke target",
                      value: `${snbt.gap} poin`,
                    },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl bg-accent p-4">
                      <p className="text-xs text-muted-foreground">{s.label}</p>
                      <p className="mt-1 text-2xl font-extrabold text-primary">{s.value}</p>
                    </div>
                  ))}
                </div>
                <p className="text-sm font-semibold">
                  {snbt.safe
                    ? "Skor rata-rata sudah mencapai estimasi. Jaga performa; hasil ini bukan jaminan kelulusan."
                    : "Fokus naikkan skor secara bertahap. Gap = estimasi skor aman − rata-rata TO terakhir."}
                </p>
                <h3 className="font-bold">Subtes prioritas</h3>
                {snbt.priorities.length ? (
                  <ul className="grid gap-3 md:grid-cols-3">
                    {snbt.priorities.map((s) => (
                      <li key={s.id} className="rounded-xl border border-border p-4">
                        <p className="text-xs font-bold text-primary">
                          {s.id} · {SUBTESTS[s.id].name}
                        </p>
                        <p className="mt-2 text-lg font-extrabold">
                          {s.score}{" "}
                          <span className="text-xs font-normal text-muted-foreground">/ 1000</span>
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Patokan latihan: naik {s.need} poin ke {major?.snbt}.
                        </p>
                        <p className="mt-3 text-xs leading-relaxed">{SUBTESTS[s.id].tip}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm">
                    Semua subtes mencapai patokan latihan. Pertahankan konsistensi dan latihan
                    berwaktu.
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  Prioritas = subtes TO terakhir dengan selisih terbesar ke patokan. Estimasi prodi
                  adalah rata-rata keseluruhan, bukan syarat minimum tiap subtes.
                </p>
                <Link to="/snbt" className="inline-block text-sm font-bold text-primary underline">
                  Kelola tryout di SNBT Tracker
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
