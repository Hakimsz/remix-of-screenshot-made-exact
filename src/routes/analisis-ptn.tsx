import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookmarkCheck,
  BookmarkPlus,
  ChartNoAxesCombined,
  GraduationCap,
  MapPin,
  Search,
  Sparkles,
  Trophy,
} from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

import {
  SELECTIVITY_META,
  SelectivityBadge,
  SubtestRadarChart,
  TargetVsYouTrack,
} from "@/components/analisis-bits";
import {
  EmptyState,
  InfoNote,
  PageHero,
  Panel,
  PillTabs,
  StatTile,
  StatusPill,
  SubtestBadge,
} from "@/components/page-bits";
import { SkulingCode, SkulingCTA } from "@/components/skuling";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  latestTryout,
  overallRaporAverage,
  selectivity,
  semesterAverages,
  snbpChance,
  snbpChoiceOrder,
  snbtGapAnalysis,
  tkaBand,
  tryoutAverage,
  type Achievement,
  type Accreditation,
  type AlumniTrack,
  type SnbpZone,
} from "@/lib/calc";
import {
  CAMPUS_DISCLAIMER,
  CAMPUSES,
  type Campus,
  type CampusMajor,
  type CampusType,
} from "@/lib/campus-data";
import { useStore } from "@/lib/store";
import { SUBTEST_IDS, SUBTESTS, type SubtestId } from "@/lib/types";
import { cn } from "@/lib/utils";

const TAB_VALUES = ["snbt", "snbp", "saran", "detail", "cari", "peringkat"] as const;
type AnalysisTab = (typeof TAB_VALUES)[number];

export const Route = createFileRoute("/analisis-ptn")({
  validateSearch: z.object({ tab: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Analisis PTN — Rasionalisasi SNBP & SNBT | Sobat PTN" },
      {
        name: "description",
        content:
          "Rasionalisasi SNBT & SNBP, saran belajar, detail prodi, pencarian kampus, dan peringkat keketatan prodi dalam satu halaman.",
      },
      { property: "og:title", content: "Analisis PTN — Sobat PTN" },
      {
        property: "og:description",
        content: "Cek posisi skor, peluang prodi, dan strategi belajar menuju PTN impian.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AnalysisPage,
});

interface ProgramEntry {
  id: string;
  campus: Campus;
  major: CampusMajor;
  level: ReturnType<typeof selectivity>;
}

const ALL_PROGRAMS: ProgramEntry[] = CAMPUSES.flatMap((campus) =>
  campus.majors.map((major) => ({
    id: `${campus.id}:${major.name}`,
    campus,
    major,
    level: selectivity(major.snbt),
  })),
);

const PTNS = CAMPUSES.filter((c) => c.type === "PTN");
const CITIES = Array.from(new Set(CAMPUSES.map((c) => c.city))).sort((a, b) => a.localeCompare(b));
const QUICK_TOPICS = [
  "Kedokteran",
  "Informatika",
  "Psikologi",
  "Hukum",
  "Manajemen",
  "Farmasi",
  "Akuntansi",
  "Ilmu Komunikasi",
];

const ZONES: Record<SnbpZone, string> = {
  hijau: "Zona Hijau",
  aman: "Zona Aman",
  waspada: "Zona Waspada",
};

const ZONE_STYLE: Record<SnbpZone, string> = {
  hijau: "border-emerald-300 bg-gradient-to-br from-emerald-50 to-teal-50",
  aman: "border-sky-300 bg-gradient-to-br from-sky-50 to-indigo-50",
  waspada: "border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50",
};

const ZONE_PILL: Record<SnbpZone, "good" | "info" | "warn"> = {
  hijau: "good",
  aman: "info",
  waspada: "warn",
};

const NAV_TABS: { value: AnalysisTab; label: string; emoji: string }[] = [
  { value: "snbt", label: "Hasil SNBT", emoji: "📈" },
  { value: "snbp", label: "Hasil SNBP", emoji: "🧮" },
  { value: "saran", label: "Saran Belajar", emoji: "🧭" },
  { value: "detail", label: "Detail Prodi", emoji: "🎓" },
  { value: "cari", label: "Cari Prodi", emoji: "🔎" },
  { value: "peringkat", label: "Peringkat", emoji: "🏆" },
];

const numberScore = (s: string) => (s.trim() === "" ? null : Number(s));
const isValidTab = (v: string | undefined): AnalysisTab =>
  TAB_VALUES.find((t) => t === v) ?? "snbt";

function AnalysisPage() {
  const { data, update } = useStore();
  const { tab } = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeTab = isValidTab(tab);

  const [campusId, setCampusId] = useState("ui");
  const [majorName, setMajorName] = useState("Ilmu Hukum");
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [achievement, setAchievement] = useState<Achievement>("none");
  const [accreditation, setAccreditation] = useState<Accreditation>("A");
  const [alumni, setAlumni] = useState<AlumniTrack>("belum");

  // Search tab state
  const [searchQ, setSearchQ] = useState("");
  const [searchPath, setSearchPath] = useState<"SNBT" | "SNBP">("SNBT");
  const [searchType, setSearchType] = useState<"Semua" | CampusType>("Semua");
  const [searchCity, setSearchCity] = useState("Semua");
  const [searchSort, setSearchSort] = useState<"ketat" | "longgar" | "nama">("ketat");

  // Rank tab state
  const [rankPath, setRankPath] = useState<"SNBT" | "SNBP">("SNBT");
  const [rankType, setRankType] = useState<"Semua" | CampusType>("Semua");

  const campus = CAMPUSES.find((c) => c.id === campusId) ?? PTNS[0] ?? CAMPUSES[0];
  const major = campus?.majors.find((m) => m.name === majorName) ?? campus?.majors[0];
  const level = major ? selectivity(major.snbt) : "sedang";

  const rapor = overallRaporAverage(data.subjects);
  const input = {
    rapor,
    pendukung: [numberScore(p1), numberScore(p2)] as [number | null, number | null],
    achievement,
    accreditation,
    alumni,
  };
  const snbpResult = major ? snbpChance({ ...input, target: major.rapor }) : null;
  const latest = latestTryout(data.tryouts);
  const snbtResult = major ? snbtGapAnalysis(latest, major.snbt) : null;
  const latestAvg = latest ? tryoutAverage(latest) : null;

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

  const setActiveTab = (next: AnalysisTab) =>
    void navigate({ to: ".", search: (prev) => ({ ...prev, tab: next }), replace: true });

  const openProgram = (c: Campus, m: CampusMajor, goTo: AnalysisTab = "detail") => {
    setCampusId(c.id);
    setMajorName(m.name);
    setActiveTab(goTo);
  };

  const isPrimaryTarget =
    campus &&
    major &&
    data.targets.some(
      (t) => t.id === data.primaryTargetId && t.campus === campus.name && t.major === major.name,
    );

  const saveAsPrimary = () => {
    if (!campus || !major) return;
    const existing = data.targets.find((t) => t.campus === campus.name && t.major === major.name);
    if (existing) {
      update((d) => ({ ...d, primaryTargetId: existing.id }));
      toast.success(`${campus.short} — ${major.name} dijadikan target utama.`);
      return;
    }
    const id = `target-${campus.id}-${Date.now()}`;
    update((d) => ({
      ...d,
      primaryTargetId: id,
      targets: [
        ...d.targets,
        {
          id,
          campus: campus.name,
          major: major.name,
          type: campus.type,
          snbt: major.snbt,
          rapor: major.rapor,
        },
      ],
    }));
    toast.success(`${campus.short} — ${major.name} disimpan ke Target Kampus!`);
  };

  const sortedSubtests = useMemo(() => {
    if (!latest) return [] as { id: SubtestId; score: number }[];
    return SUBTEST_IDS.map((id) => ({ id, score: latest.scores[id] })).sort(
      (a, b) => b.score - a.score,
    );
  }, [latest]);

  const filteredPrograms = useMemo(() => {
    const term = searchQ.trim().toLowerCase();
    return ALL_PROGRAMS.filter((p) => searchType === "Semua" || p.campus.type === searchType)
      .filter((p) => searchCity === "Semua" || p.campus.city === searchCity)
      .filter(
        (p) =>
          term === "" ||
          p.major.name.toLowerCase().includes(term) ||
          p.campus.name.toLowerCase().includes(term) ||
          p.campus.short.toLowerCase().includes(term) ||
          p.campus.city.toLowerCase().includes(term),
      )
      .sort((a, b) => {
        if (searchSort === "nama") {
          return (
            a.major.name.localeCompare(b.major.name) || a.campus.short.localeCompare(b.campus.short)
          );
        }
        const av = searchPath === "SNBT" ? a.major.snbt : a.major.rapor;
        const bv = searchPath === "SNBT" ? b.major.snbt : b.major.rapor;
        return searchSort === "ketat" ? bv - av : av - bv;
      });
  }, [searchCity, searchPath, searchQ, searchSort, searchType]);

  const rankedList = useMemo(() => {
    const base = ALL_PROGRAMS.filter((p) => rankType === "Semua" || p.campus.type === rankType);
    const score = (p: ProgramEntry) => (rankPath === "SNBT" ? p.major.snbt : p.major.rapor);
    return {
      tightest: [...base].sort((a, b) => score(b) - score(a)).slice(0, 10),
      mostAccessible: [...base].sort((a, b) => score(a) - score(b)).slice(0, 10),
    };
  }, [rankPath, rankType]);

  const tkaRef = major ? tkaBand(major.rapor, "sedang") : null;
  const raporDiff = rapor !== null && major ? Number((rapor - major.rapor).toFixed(1)) : null;
  const snbtDiff = latestAvg !== null && major ? latestAvg - major.snbt : null;

  const showProgramPicker = activeTab === "snbt" || activeTab === "snbp" || activeTab === "saran";

  return (
    <div className="tone-blue space-y-5">
      <div className="space-y-1">
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-primary">
          Sistem Analisis SNBP & SNBT
        </p>
        <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">
          Bantu kamu tahu <span className="text-primary">peluang lolos PTN</span>
        </h1>
        <p className="text-sm text-muted-foreground">
          Bandingkan posisimu terhadap estimasi target prodi, susun strategi belajar, dan jelajahi
          kampus impian.
        </p>
      </div>

      <PillTabs
        label="Sub-navigasi Analisis PTN"
        items={NAV_TABS}
        value={activeTab}
        onChange={setActiveTab}
      />

      {showProgramPicker && campus && major ? (
        <section className="card-surface p-4 sm:p-5">
          <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] md:items-end">
            <div className="space-y-1.5">
              <label htmlFor="analysis-campus" className="text-xs font-bold text-muted-foreground">
                Kampus tujuan
              </label>
              <Select
                value={campusId}
                onValueChange={(v) => {
                  setCampusId(v);
                  setMajorName(CAMPUSES.find((c) => c.id === v)?.majors[0]?.name ?? "");
                }}
              >
                <SelectTrigger id="analysis-campus" className="h-11 bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CAMPUSES.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name} ({c.short})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="analysis-major" className="text-xs font-bold text-muted-foreground">
                Program studi
              </label>
              <Select value={major.name} onValueChange={setMajorName}>
                <SelectTrigger id="analysis-major" className="h-11 bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {campus.majors.map((m) => (
                    <SelectItem key={m.name} value={m.name}>
                      {m.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-wrap items-center gap-2 md:justify-end">
              <SelectivityBadge level={level} />
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={() => setActiveTab("detail")}
              >
                Detail Prodi <ArrowRight className="size-3.5" />
              </Button>
            </div>
          </div>
        </section>
      ) : null}

      {/* 1. HASIL SNBT */}
      {activeTab === "snbt" && campus && major ? (
        <div className="space-y-5">
          {snbtResult && latest && latestAvg !== null ? (
            <>
              <section className="card-surface space-y-5 p-4 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-muted-foreground">
                      Pilihan aktif · {latest.name}
                    </p>
                    <h2 className="mt-0.5 text-xl font-extrabold text-foreground sm:text-2xl">
                      {major.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {campus.name} ({campus.short}) · {campus.city}
                    </p>
                  </div>
                  <StatusPill
                    kind={snbtResult.safe ? "good" : snbtResult.gap <= 40 ? "warn" : "bad"}
                    className="px-3.5 py-1 text-xs"
                  >
                    {snbtResult.safe
                      ? "Berpeluang kuat"
                      : snbtResult.gap <= 40
                        ? "Cukup dekat"
                        : "Perlu dikejar"}
                  </StatusPill>
                </div>

                <TargetVsYouTrack
                  label="Posisi skor tryout terakhirmu dibanding estimasi target prodi"
                  min={Math.max(200, Math.min(latestAvg, major.snbt) - 100)}
                  max={Math.min(1000, Math.max(latestAvg, major.snbt) + 100)}
                  current={latestAvg}
                  target={major.snbt}
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                  <StatTile
                    label="Skor akhir kamu"
                    value={snbtResult.average}
                    hint={data.isDemo ? "Data contoh" : latest.date}
                  />
                  <StatTile label="Skor target" value={major.snbt} hint="Estimasi skor aman" />
                  <StatTile
                    label="Selisih"
                    value={
                      <span
                        className={cn(
                          snbtDiff !== null && snbtDiff >= 0
                            ? "text-success-ink"
                            : "text-danger-ink",
                        )}
                      >
                        {snbtDiff !== null && snbtDiff > 0 ? `+${snbtDiff}` : snbtDiff}
                      </span>
                    }
                    hint={snbtResult.safe ? "Melampaui estimasi" : "Poin ke target"}
                  />
                  <StatTile
                    label="Keketatan"
                    value={<SelectivityBadge level={level} />}
                    hint={SELECTIVITY_META[level].desc}
                  />
                </div>
              </section>

              <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <Panel
                  title="Profil 7 subtes"
                  desc="Perbandingan sebaran skor terakhirmu terhadap target prodi."
                >
                  <SubtestRadarChart
                    scores={latest.scores}
                    target={major.snbt}
                    targetLabel={`Target ${major.snbt}`}
                  />
                  <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs font-semibold text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full bg-primary" /> Skormu
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full bg-amber-400" /> Target prodi
                    </span>
                  </div>
                </Panel>

                <Panel
                  title="Skor kamu vs target per subtes"
                  desc="Garis vertikal menunjukkan estimasi skor target; hijau berarti sudah melampaui."
                >
                  <div className="space-y-3">
                    {SUBTEST_IDS.map((id) => {
                      const sc = latest.scores[id];
                      const diff = sc - major.snbt;
                      const barPct = Math.min(100, Math.round((sc / 1000) * 100));
                      const targetPct = Math.min(98, Math.round((major.snbt / 1000) * 100));
                      const met = diff >= 0;
                      return (
                        <div key={id} className="space-y-1">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="min-w-0 truncate font-bold text-foreground">
                              {id}{" "}
                              <span className="font-normal text-muted-foreground">
                                · {SUBTESTS[id].name}
                              </span>
                            </span>
                            <span className="shrink-0 tabular-nums">
                              <strong className={met ? "text-success-ink" : "text-foreground"}>
                                {sc}
                              </strong>{" "}
                              <span className="text-muted-foreground">/ {major.snbt}</span>
                            </span>
                          </div>
                          <div className="relative h-3 rounded-full bg-muted">
                            <div
                              className={cn(
                                "h-full rounded-full transition-all",
                                met ? "bg-emerald-500" : "bg-amber-400",
                              )}
                              style={{ width: `${barPct}%` }}
                            />
                            <span
                              aria-hidden
                              className="absolute -top-0.5 h-4 w-0.5 bg-foreground"
                              style={{ left: `${targetPct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-border/60 pt-3">
                    <Button asChild variant="outline" size="sm" className="rounded-full">
                      <Link to="/snbt">Kelola SNBT Tracker</Link>
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      className="rounded-full"
                      onClick={() => setActiveTab("saran")}
                    >
                      Lihat Saran Belajar →
                    </Button>
                  </div>
                </Panel>
              </div>
            </>
          ) : (
            <Panel title="Hasil SNBT">
              <EmptyState
                icon={<ChartNoAxesCombined />}
                title="Belum ada riwayat tryout"
                desc="Masukkan skor tujuh subtes di SNBT Tracker agar kami bisa membandingkan nilaimu dengan target prodi."
                action={
                  <Button asChild className="rounded-full">
                    <Link to="/snbt">Input Tryout Pertama</Link>
                  </Button>
                }
              />
            </Panel>
          )}
        </div>
      ) : null}

      {/* 2. HASIL SNBP */}
      {activeTab === "snbp" && campus && major ? (
        <div className="grid gap-5 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)]">
          <Panel
            title="Data rapor & konteks sekolah"
            desc="Lengkapi dua mapel pendukung agar hasil simulasi SNBP lebih relevan."
          >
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
                  { id: "p1", name: "Mapel Pendukung 1", value: p1, setter: setP1 },
                  { id: "p2", name: "Mapel Pendukung 2", value: p2, setter: setP2 },
                ].map((field) => (
                  <div key={field.id} className="space-y-1.5">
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

              <div className="space-y-1.5">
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
                    <SelectItem value="none">Tidak ada</SelectItem>
                    <SelectItem value="kab">Tingkat Kabupaten / Kota</SelectItem>
                    <SelectItem value="prov">Tingkat Provinsi</SelectItem>
                    <SelectItem value="nasional">Tingkat Nasional</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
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
                      <SelectItem value="A">Akreditasi A</SelectItem>
                      <SelectItem value="B">Akreditasi B</SelectItem>
                      <SelectItem value="C">Akreditasi C / Lainnya</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="alumni" className="text-sm font-semibold">
                    Jejak alumni di PTN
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
                      <SelectItem value="baik">Baik — ada alumni</SelectItem>
                      <SelectItem value="belum">Belum ada / tidak tahu</SelectItem>
                      <SelectItem value="buruk">Kurang baik</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </Panel>

          <Panel
            title="Hasil simulasi SNBP"
            desc="Posisi rapormu terhadap estimasi prodi tujuan serta rekomendasi urutan pilihan."
          >
            <div className="space-y-4" aria-live="polite">
              {snbpResult && rapor !== null ? (
                <>
                  <div
                    className={cn("rounded-2xl border p-5 shadow-xs", ZONE_STYLE[snbpResult.zone])}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <StatusPill kind={ZONE_PILL[snbpResult.zone]} className="px-3 py-1 text-xs">
                        <span data-testid="snbp-zone">{ZONES[snbpResult.zone]}</span>
                      </StatusPill>
                      <SelectivityBadge level={level} />
                    </div>
                    <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                      <p
                        className={cn(
                          "text-5xl font-extrabold tabular-nums",
                          snbpResult.zone === "hijau"
                            ? "text-emerald-700"
                            : snbpResult.zone === "aman"
                              ? "text-indigo-700"
                              : "text-amber-700",
                        )}
                        data-testid="snbp-chance"
                      >
                        {snbpResult.chance}%
                      </p>
                      <span className="text-xs font-semibold text-muted-foreground">
                        Indikator peluang simulasi
                      </span>
                    </div>
                    <Progress
                      value={snbpResult.chance}
                      className="mt-3 h-3"
                      aria-label="Persentase peluang simulasi SNBP"
                    />
                    <p className="mt-3 text-sm leading-relaxed text-foreground">
                      {snbpResult.zone === "hijau"
                        ? "Profil rapormu kuat dalam simulasi. Pastikan status eligible dan jaga konsistensi nilai."
                        : snbpResult.zone === "aman"
                          ? "Target cukup seimbang dalam simulasi. Siapkan pilihan kedua yang lebih aman."
                          : "Target masih menantang. Pertimbangkan prodi cadangan yang lebih realistis dan tetap siapkan SNBT."}
                    </p>
                  </div>

                  <TargetVsYouTrack
                    label="Rata-rata rapor kamu dibanding estimasi target prodi"
                    min={Math.max(60, Math.min(rapor, major.rapor) - 8)}
                    max={Math.min(100, Math.max(rapor, major.rapor) + 6)}
                    current={rapor}
                    target={major.rapor}
                  />

                  <div className="grid grid-cols-3 gap-2.5">
                    <StatTile label="Rapor kamu" value={rapor} />
                    <StatTile label="Target rapor" value={major.rapor} />
                    <StatTile
                      label="Selisih"
                      value={
                        <span
                          className={cn(
                            raporDiff !== null && raporDiff >= 0
                              ? "text-success-ink"
                              : "text-danger-ink",
                          )}
                        >
                          {raporDiff !== null && raporDiff > 0 ? `+${raporDiff}` : raporDiff}
                        </span>
                      }
                    />
                  </div>

                  {order ? (
                    <div className="space-y-2.5 pt-1">
                      <h3 className="text-sm font-extrabold text-foreground">
                        Saran urutan pilihan
                      </h3>
                      {[
                        { n: 1, o: order.first },
                        { n: 2, o: order.second },
                      ].map(({ n, o }) => (
                        <div
                          key={n}
                          className="flex items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/40 p-3.5"
                        >
                          <div className="min-w-0">
                            <span className="inline-flex rounded-full bg-primary px-2 py-0.5 text-[10px] font-extrabold text-primary-foreground">
                              Pilihan {n}
                            </span>
                            <p className="mt-1 truncate font-bold text-foreground">
                              {o?.label ?? "Belum ada alternatif di katalog"}
                            </p>
                          </div>
                          {o ? (
                            <div className="shrink-0 text-right">
                              <p className="text-lg font-extrabold tabular-nums text-primary">
                                {o.chance}%
                              </p>
                              <StatusPill kind={ZONE_PILL[o.zone]}>{ZONES[o.zone]}</StatusPill>
                            </div>
                          ) : null}
                        </div>
                      ))}
                      <p className="text-xs text-muted-foreground">
                        {order.replaced
                          ? "Prodi tujuan masih Waspada; Pilihan 1 disarankan diganti alternatif yang lebih realistis. "
                          : "Pilihan 1 mempertahankan prodi tujuanmu. "}
                        Konsultasikan kesesuaian minat, lokasi kampus, dan aturan SNBP terbaru
                        bersama guru BK.
                      </p>
                    </div>
                  ) : null}
                </>
              ) : (
                <EmptyState
                  icon={<ChartNoAxesCombined />}
                  title="Lengkapi rapor dan 2 mapel pendukung"
                  desc="Isi kedua nilai mapel pendukung (0–100) untuk melihat indikator peluang dan saran urutan pilihan."
                />
              )}
            </div>
          </Panel>
        </div>
      ) : null}

      {/* 3. SARAN BELAJAR */}
      {activeTab === "saran" && campus && major ? (
        <div className="space-y-5">
          {snbtResult && latest && latestAvg !== null ? (
            <Panel
              title="Saran Belajar Personal"
              desc={`Disusun untuk target ${major.name} — ${campus.short}`}
            >
              <div className="space-y-6">
                <section className="space-y-2">
                  <h3 className="text-sm font-extrabold uppercase tracking-wide text-primary">
                    Kondisi kamu saat ini
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground">
                    Rata-rata tryout terakhirmu adalah <strong>{latestAvg}</strong> ({latest.name}).
                    Subtes terkuatmu saat ini yaitu{" "}
                    <strong>
                      {sortedSubtests[0]
                        ? `${SUBTESTS[sortedSubtests[0].id].name} (${sortedSubtests[0].score})`
                        : "—"}
                    </strong>
                    {sortedSubtests[1]
                      ? ` dan ${SUBTESTS[sortedSubtests[1].id].name} (${sortedSubtests[1].score})`
                      : ""}
                    . Sementara yang paling perlu dikejar adalah{" "}
                    <strong>
                      {sortedSubtests.at(-1)
                        ? `${SUBTESTS[sortedSubtests.at(-1)!.id].name} (${sortedSubtests.at(-1)!.score})`
                        : "—"}
                    </strong>
                    .
                  </p>
                </section>

                <section className="space-y-2 rounded-2xl border border-indigo-100 bg-indigo-50/40 p-4">
                  <h3 className="text-sm font-extrabold uppercase tracking-wide text-indigo-800">
                    Peluang di pilihanmu
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground">
                    Untuk <strong>{major.name}</strong> di <strong>{campus.name}</strong>, estimasi
                    skor aman berada di angka <strong>{major.snbt}</strong> dengan kategori{" "}
                    <strong>{SELECTIVITY_META[level].label}</strong>.{" "}
                    {snbtResult.safe
                      ? "Skor rata-ratamu sudah melampaui estimasi ini—pertahankan konsistensi dan latihan berwaktu agar performa tetap stabil."
                      : `Kamu perlu menaikkan rata-rata skor sekitar ${snbtResult.gap} poin secara bertahap agar posisi lebih aman.`}
                  </p>
                  {order?.second ? (
                    <p className="text-xs text-muted-foreground">
                      Alternatif cadangan dari simulasi rapor: <strong>{order.second.label}</strong>{" "}
                      ({ZONES[order.second.zone]}).
                    </p>
                  ) : null}
                </section>

                <section className="space-y-3">
                  <h3 className="text-sm font-extrabold uppercase tracking-wide text-primary">
                    Rencana belajar prioritas
                  </h3>
                  {snbtResult.priorities.length ? (
                    <ol className="space-y-3">
                      {snbtResult.priorities.map((s, idx) => (
                        <li
                          key={s.id}
                          className="flex gap-3 rounded-2xl border border-border bg-muted/20 p-4"
                        >
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-primary-foreground">
                            {idx + 1}
                          </span>
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <SubtestBadge id={s.id} />
                              <p className="text-sm font-bold text-foreground">
                                {SUBTESTS[s.id].name}
                              </p>
                              <StatusPill kind="warn">
                                {s.score} → {major.snbt} (+{s.need} poin)
                              </StatusPill>
                            </div>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                              {SUBTESTS[s.id].tip}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="rounded-2xl border border-success/35 bg-success/10 p-4 text-sm font-semibold text-success-ink">
                      Semua subtesmu sudah berada di atas estimasi target prodi ini. Lanjutkan
                      latihan simulasi penuh agar tetap tajam saat ujian.
                    </p>
                  )}
                </section>

                <div className="flex flex-wrap gap-2">
                  <Button asChild className="rounded-full">
                    <Link to="/materi">Buka Materi & Latihan →</Link>
                  </Button>
                  <Button asChild variant="outline" className="rounded-full">
                    <Link to="/jadwal">Atur Jadwal Belajar</Link>
                  </Button>
                </div>
              </div>
            </Panel>
          ) : (
            <Panel title="Saran Belajar Personal">
              <EmptyState
                icon={<Sparkles />}
                title="Masukkan skor tryout terlebih dulu"
                desc="Saran belajar disusun otomatis berdasarkan kekuatan dan subtes yang paling perlu dikejar dari tryout terakhirmu."
                action={
                  <Button asChild className="rounded-full">
                    <Link to="/snbt">Isi SNBT Tracker</Link>
                  </Button>
                }
              />
            </Panel>
          )}
        </div>
      ) : null}

      {/* 4. DETAIL PRODI */}
      {activeTab === "detail" && campus && major ? (
        <div className="space-y-5">
          <PageHero
            tone="blue"
            eyebrow={`${campus.type} · ${campus.city}`}
            title={major.name}
            desc={`${campus.name} (${campus.short}) — Estimasi tingkat keketatan: ${SELECTIVITY_META[level].label}.`}
            actions={
              <>
                <Button
                  type="button"
                  variant="cta"
                  className="rounded-full"
                  onClick={saveAsPrimary}
                >
                  {isPrimaryTarget ? (
                    <>
                      <BookmarkCheck /> Target Utamamu
                    </>
                  ) : (
                    <>
                      <BookmarkPlus /> Jadikan Target Utama
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  className="rounded-full"
                  onClick={() => setActiveTab("cari")}
                >
                  Cari prodi lain
                </Button>
              </>
            }
          />

          <section className="grid gap-3 sm:grid-cols-3">
            <StatTile
              label="Target rapor SNBP"
              value={major.rapor}
              hint="Skala 0–100 (estimasi aman)"
              className="border-t-4 border-t-emerald-500"
            />
            <StatTile
              label="Estimasi skor SNBT"
              value={major.snbt}
              hint="Skala 0–1000 (estimasi aman)"
              className="border-t-4 border-t-blue-500"
            />
            <StatTile
              label="Rentang acuan TKA"
              value={tkaRef ? `${tkaRef.min}–${tkaRef.max}` : "—"}
              hint="Skala 0–800 (perkiraan)"
              className="border-t-4 border-t-violet-500"
            />
          </section>

          <div className="grid gap-5 lg:grid-cols-2">
            <Panel
              title="Bandingkan dengan profilmu"
              desc="Cepat cek apakah skor terakhirmu sudah mendekati estimasi prodi ini."
            >
              {latest ? (
                <SubtestRadarChart
                  scores={latest.scores}
                  target={major.snbt}
                  targetLabel={`Target ${major.snbt}`}
                />
              ) : (
                <EmptyState
                  icon={<GraduationCap />}
                  title="Belum ada data tryout"
                  desc="Tambahkan skor tryout di SNBT Tracker untuk melihat grafik perbandingan."
                />
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                <Button size="sm" className="rounded-full" onClick={() => setActiveTab("snbt")}>
                  Analisis SNBT
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => setActiveTab("snbp")}
                >
                  Analisis SNBP
                </Button>
              </div>
            </Panel>

            <Panel
              title={`Prodi lain di ${campus.short}`}
              desc="Klik untuk membandingkan target nilai program studi di kampus yang sama."
            >
              <div className="space-y-2.5">
                {campus.majors.map((m) => {
                  const selected = m.name === major.name;
                  const mLevel = selectivity(m.snbt);
                  return (
                    <button
                      key={m.name}
                      type="button"
                      onClick={() => setMajorName(m.name)}
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-colors",
                        selected
                          ? "border-primary bg-accent/70"
                          : "border-border bg-card hover:bg-muted/50",
                      )}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-foreground">{m.name}</p>
                        <p className="text-xs text-muted-foreground">
                          SNBT {m.snbt} · Rapor {m.rapor}
                        </p>
                      </div>
                      <SelectivityBadge level={mLevel} />
                    </button>
                  );
                })}
              </div>
            </Panel>
          </div>
        </div>
      ) : null}

      {/* 5. CARI PRODI */}
      {activeTab === "cari" ? (
        <div className="space-y-5">
          <PageHero
            tone="blue"
            eyebrow="Katalog Kampus & Prodi"
            title="Cari Prodi"
            highlight="& PTN"
            desc="Temukan program studi dari katalog PTN, Vokasi, dan PTS lalu lihat estimasi target serta keketatannya."
          >
            <div className="grid max-w-xl grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl bg-card/15 px-3 py-2">
                <p className="text-xl font-extrabold tabular-nums">{ALL_PROGRAMS.length}</p>
                <p className="text-[11px] opacity-85">Prodi terdata</p>
              </div>
              <div className="rounded-2xl bg-card/15 px-3 py-2">
                <p className="text-xl font-extrabold tabular-nums">{CAMPUSES.length}</p>
                <p className="text-[11px] opacity-85">Kampus</p>
              </div>
              <div className="rounded-2xl bg-card/15 px-3 py-2">
                <p className="text-xl font-extrabold tabular-nums">{CITIES.length}</p>
                <p className="text-[11px] opacity-85">Kota</p>
              </div>
            </div>
          </PageHero>

          <section className="card-surface space-y-4 p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-2">
              {(["SNBT", "SNBP"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  aria-pressed={searchPath === p}
                  onClick={() => setSearchPath(p)}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-1.5 text-xs font-extrabold transition-colors",
                    searchPath === p
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:bg-accent",
                  )}
                >
                  {p}
                </button>
              ))}
              <div className="ml-auto flex flex-wrap gap-2 text-[11px] font-semibold text-muted-foreground">
                {(["sangat-ketat", "ketat", "sedang", "longgar"] as const).map((k) => (
                  <SelectivityBadge key={k} level={k} />
                ))}
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))]">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={searchQ}
                  onChange={(e) => setSearchQ(e.target.value)}
                  placeholder="Cari jurusan atau kampus…"
                  aria-label="Cari jurusan atau kampus"
                  className="h-10 bg-card pl-9"
                />
              </div>
              <Select
                value={searchType}
                onValueChange={(v) => {
                  if (v === "Semua" || v === "PTN" || v === "PTS" || v === "Vokasi")
                    setSearchType(v);
                }}
              >
                <SelectTrigger className="h-10">
                  <SelectValue placeholder="Jenis kampus" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Semua">Semua jenis</SelectItem>
                  <SelectItem value="PTN">PTN</SelectItem>
                  <SelectItem value="Vokasi">Vokasi</SelectItem>
                  <SelectItem value="PTS">PTS</SelectItem>
                </SelectContent>
              </Select>
              <Select value={searchCity} onValueChange={setSearchCity}>
                <SelectTrigger className="h-10">
                  <SelectValue placeholder="Semua kota" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Semua">Semua kota</SelectItem>
                  {CITIES.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={searchSort}
                onValueChange={(v) => {
                  if (v === "ketat" || v === "longgar" || v === "nama") setSearchSort(v);
                }}
              >
                <SelectTrigger className="h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ketat">Paling ketat</SelectItem>
                  <SelectItem value="longgar">Lebih terjangkau</SelectItem>
                  <SelectItem value="nama">Nama A–Z</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-semibold text-muted-foreground">Coba:</span>
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSearchQ(searchQ === topic ? "" : topic)}
                  className={cn(
                    "cursor-pointer rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors",
                    searchQ === topic
                      ? "border-primary bg-accent text-primary"
                      : "border-border bg-muted/40 text-muted-foreground hover:bg-accent",
                  )}
                >
                  {topic}
                </button>
              ))}
            </div>
          </section>

          <p className="text-xs font-bold text-muted-foreground">
            Menampilkan {filteredPrograms.length} program studi ({searchPath})
          </p>

          {filteredPrograms.length === 0 ? (
            <EmptyState
              icon={<Search />}
              title="Prodi tidak ditemukan"
              desc="Coba ganti kata kunci atau reset filter kota dan jenis kampus."
              action={
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => {
                    setSearchQ("");
                    setSearchCity("Semua");
                    setSearchType("Semua");
                  }}
                >
                  Reset pencarian
                </Button>
              }
            />
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredPrograms.map((p) => (
                <article
                  key={p.id}
                  className="card-surface card-lift flex flex-col justify-between gap-3 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-base font-bold text-foreground">{p.major.name}</p>
                      <p className="mt-0.5 text-xs font-semibold text-primary">
                        {p.campus.name} ({p.campus.short})
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="size-3" /> {p.campus.city} · {p.campus.type}
                      </p>
                    </div>
                    <SelectivityBadge level={p.level} />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                    <div className="flex gap-3 text-xs">
                      <span>
                        <span className="text-muted-foreground">SNBT:</span>{" "}
                        <strong className="tabular-nums text-foreground">{p.major.snbt}</strong>
                      </span>
                      <span>
                        <span className="text-muted-foreground">Rapor:</span>{" "}
                        <strong className="tabular-nums text-foreground">{p.major.rapor}</strong>
                      </span>
                    </div>
                    <div className="flex gap-1.5">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-8 rounded-full text-xs"
                        onClick={() =>
                          openProgram(p.campus, p.major, searchPath === "SNBT" ? "snbt" : "snbp")
                        }
                      >
                        Analisis
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        className="h-8 rounded-full text-xs"
                        onClick={() => openProgram(p.campus, p.major, "detail")}
                      >
                        Detail
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      ) : null}

      {/* 6. PERINGKAT */}
      {activeTab === "peringkat" ? (
        <div className="space-y-5">
          <PageHero
            tone="blue"
            eyebrow="Top 10 Katalog"
            title="Peringkat Prodi"
            highlight="Estimasi"
            desc="Bandingkan prodi dengan estimasi persaingan tertinggi dan yang lebih terjangkau di tiap jalur."
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(["SNBT", "SNBP"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  aria-pressed={rankPath === p}
                  onClick={() => setRankPath(p)}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-1.5 text-sm font-extrabold transition-colors",
                    rankPath === p
                      ? "border-primary bg-primary text-primary-foreground shadow-xs"
                      : "border-border bg-card text-muted-foreground hover:bg-accent",
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(["Semua", "PTN", "Vokasi", "PTS"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={rankType === t}
                  onClick={() => setRankType(t)}
                  className={cn(
                    "cursor-pointer rounded-full border px-3 py-1 text-xs font-bold transition-colors",
                    rankType === t
                      ? "border-primary bg-accent text-primary"
                      : "border-border bg-card text-muted-foreground hover:bg-muted",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {[
              {
                title: "Paling ketat",
                desc: `10 prodi dengan estimasi ${rankPath} tertinggi.`,
                icon: <Trophy className="size-4 text-amber-600" />,
                rows: rankedList.tightest,
              },
              {
                title: "Lebih terjangkau",
                desc: `10 prodi dengan estimasi ${rankPath} paling longgar di katalog.`,
                icon: <Sparkles className="size-4 text-emerald-600" />,
                rows: rankedList.mostAccessible,
              },
            ].map((board) => (
              <Panel key={board.title} title={board.title} desc={board.desc} action={board.icon}>
                <ol className="space-y-2.5">
                  {board.rows.map((p, idx) => (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => openProgram(p.campus, p.major, "detail")}
                        className="flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-border/80 bg-card p-3 text-left transition-colors hover:border-primary/40 hover:bg-accent/40"
                      >
                        <span
                          className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums",
                            idx === 0
                              ? "bg-amber-300 text-amber-950"
                              : idx === 1
                                ? "bg-slate-200 text-slate-800"
                                : idx === 2
                                  ? "bg-orange-200 text-orange-950"
                                  : "bg-muted text-muted-foreground",
                          )}
                        >
                          {idx + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold text-foreground">
                            {p.major.name}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {p.campus.name} ({p.campus.short}) · {p.campus.type}
                          </p>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="text-base font-extrabold tabular-nums text-primary">
                            {rankPath === "SNBT" ? p.major.snbt : p.major.rapor}
                          </p>
                          <p className="text-[10px] font-semibold text-muted-foreground">
                            {rankPath === "SNBT" ? "skor" : "rapor"}
                          </p>
                        </div>
                      </button>
                    </li>
                  ))}
                </ol>
              </Panel>
            ))}
          </div>
        </div>
      ) : null}

      <InfoNote>
        <strong>Simulasi, bukan prediksi kelulusan resmi.</strong> {CAMPUS_DISCLAIMER} Selalu
        konfirmasi daya tampung, persyaratan mapel pendukung, dan kebijakan terkini di laman resmi
        SNPMB atau PTN tujuan.
      </InfoNote>

      <SkulingCTA>
        Maksimalkan persiapanmu lewat Tryout Skuling. Evaluasi hasil, perkuat subtes prioritas, dan
        gunakan kode <SkulingCode /> untuk diskon <strong>10%</strong>.
      </SkulingCTA>
    </div>
  );
}
