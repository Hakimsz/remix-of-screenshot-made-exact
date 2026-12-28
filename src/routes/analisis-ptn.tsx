import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookmarkCheck,
  BookmarkPlus,
  Calculator,
  ChartNoAxesCombined,
  Flame,
  GraduationCap,
  MapPin,
  Scale,
  Search,
  Sparkles,
  Trash2,
  Trophy,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

import {
  estimateDemandScore,
  getJenjang,
  getProvince,
  SELECTIVITY_META,
  SelectivityBadge,
  SubtestRadarChart,
  TargetVsYouTrack,
  type Jenjang,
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

const TAB_VALUES = ["snbt", "snbp", "saran", "detail", "cari", "peringkat", "bandingkan"] as const;
type AnalysisTab = (typeof TAB_VALUES)[number];

export const Route = createFileRoute("/analisis-ptn")({
  validateSearch: z.object({ tab: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Analisis PTN — Rasionalisasi SNBP & SNBT | Sobat PTN" },
      {
        name: "description",
        content:
          "Rasionalisasi SNBT & SNBP, saran belajar, detail prodi, pencarian kampus, peringkat, dan perbandingan prodi dalam satu halaman.",
      },
      { property: "og:title", content: "Analisis PTN — Sobat PTN" },
      {
        property: "og:description",
        content: "Cek posisi skor, peluang prodi, perbandingan, dan strategi belajar PTN.",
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
  jenjang: Jenjang;
  province: string;
  demand: number;
}

const ALL_PROGRAMS: ProgramEntry[] = CAMPUSES.flatMap((campus) =>
  campus.majors.map((major) => ({
    id: `${campus.id}:${major.name}`,
    campus,
    major,
    level: selectivity(major.snbt),
    jenjang: getJenjang(major.name),
    province: getProvince(campus.city),
    demand: estimateDemandScore(major, campus.type),
  })),
);

const DEFAULT_COMPARE_IDS = [
  "ui:Pendidikan Dokter",
  "ugm:Kedokteran",
  "itb:STEI — Komputasi",
].filter((id) => ALL_PROGRAMS.some((p) => p.id === id));

const PTNS = CAMPUSES.filter((c) => c.type === "PTN");
const PROVINCES = Array.from(new Set(ALL_PROGRAMS.map((p) => p.province))).sort((a, b) =>
  a.localeCompare(b),
);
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

const numberScore = (s: string) => (s.trim() === "" ? null : Number(s));
const isValidTab = (v: string | undefined): AnalysisTab =>
  TAB_VALUES.find((t) => t === v) ?? "snbt";

function snbtStatus(safe: boolean, gap: number) {
  if (safe) return { label: "Aman", kind: "good" as const };
  if (gap <= 50) return { label: "Berpeluang", kind: "warn" as const };
  return { label: "Sangat Berisiko", kind: "bad" as const };
}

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

  // Bandingkan state (max 4 prodi)
  const [compareIds, setCompareIds] = useState<string[]>(DEFAULT_COMPARE_IDS);
  const [addCompareId, setAddCompareId] = useState<string>("");

  // Search tab state
  const [searchQ, setSearchQ] = useState("");
  const [searchPath, setSearchPath] = useState<"SNBT" | "SNBP">("SNBT");
  const [searchProvince, setSearchProvince] = useState("Semua");
  const [searchJenjang, setSearchJenjang] = useState<"Semua" | Jenjang>("Semua");
  const [searchType, setSearchType] = useState<"Semua" | CampusType>("Semua");
  const [searchSort, setSearchSort] = useState<"ketat" | "longgar" | "diminati" | "nama">("ketat");

  // Rank tab state
  const [rankPath, setRankPath] = useState<"SNBT" | "SNBP">("SNBT");
  const [rankType, setRankType] = useState<"Semua" | CampusType>("Semua");
  const [rankJenjang, setRankJenjang] = useState<"Semua" | Jenjang>("Semua");

  const campus = CAMPUSES.find((c) => c.id === campusId) ?? PTNS[0] ?? CAMPUSES[0];
  const major = campus?.majors.find((m) => m.name === majorName) ?? campus?.majors[0];
  const currentId = campus && major ? `${campus.id}:${major.name}` : "";
  const level = major ? selectivity(major.snbt) : "sedang";
  const currentJenjang = major ? getJenjang(major.name) : "S1";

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
  const tkaRef = major ? tkaBand(major.rapor, "sedang") : null;

  const snbpOptions = useMemo(
    () =>
      PTNS.flatMap((c) =>
        c.majors.flatMap((m) => {
          const r = snbpChance({ ...input, target: m.rapor });
          return r
            ? [
                {
                  id: `${c.id}:${m.name}`,
                  campus: c,
                  major: m,
                  campusId: c.id,
                  label: `${c.short} — ${m.name}`,
                  estimate: m.rapor,
                  chance: r.chance,
                  zone: r.zone,
                },
              ]
            : [];
        }),
      ),
    [accreditation, achievement, alumni, p1, p2, rapor],
  );

  const chosen = snbpOptions.find((o) => o.id === currentId);
  const order = chosen ? snbpChoiceOrder(chosen, snbpOptions) : null;

  const betterAlternatives = useMemo(() => {
    if (!chosen) return [];
    return snbpOptions
      .filter((o) => o.id !== chosen.id && o.chance > chosen.chance)
      .sort((a, b) => b.chance - a.chance || b.estimate - a.estimate)
      .slice(0, 4);
  }, [chosen, snbpOptions]);

  const navTabs = useMemo(
    () => [
      { value: "snbt" as const, label: "Hasil SNBT", emoji: "📈" },
      { value: "snbp" as const, label: "Hasil SNBP", emoji: "🧮" },
      { value: "saran" as const, label: "Saran Belajar", emoji: "🧭" },
      { value: "detail" as const, label: "Detail Prodi", emoji: "🎓" },
      { value: "cari" as const, label: "Cari Prodi", emoji: "🔎" },
      { value: "peringkat" as const, label: "Peringkat", emoji: "🏆" },
      {
        value: "bandingkan" as const,
        label: `Bandingkan (${compareIds.length}/4)`,
        emoji: "⚖️",
      },
    ],
    [compareIds.length],
  );

  const setActiveTab = (next: AnalysisTab) =>
    void navigate({ to: ".", search: (prev) => ({ ...prev, tab: next }), replace: true });

  const openProgram = (c: Campus, m: CampusMajor, goTo: AnalysisTab = "detail") => {
    setCampusId(c.id);
    setMajorName(m.name);
    setActiveTab(goTo);
  };

  const toggleCompare = (id: string, label?: string) => {
    if (compareIds.includes(id)) {
      setCompareIds((prev) => prev.filter((x) => x !== id));
      toast.info(`${label ?? "Prodi"} dihapus dari daftar bandingkan.`);
      return;
    }
    if (compareIds.length >= 4) {
      toast.warning("Maksimal 4 prodi bisa dibandingkan sekaligus. Hapus satu dulu ya.");
      return;
    }
    setCompareIds((prev) => [...prev, id]);
    toast.success(`${label ?? "Prodi"} ditambahkan ke Bandingkan.`);
  };

  const isSavedTarget =
    campus && major && data.targets.some((t) => t.campus === campus.name && t.major === major.name);

  const saveAsPrimary = () => {
    if (!campus || !major) return;
    const existing = data.targets.find((t) => t.campus === campus.name && t.major === major.name);
    if (existing) {
      update((d) => ({ ...d, primaryTargetId: existing.id }));
      toast.success(`${campus.short} — ${major.name} disimpan sebagai target utama.`);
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
      .filter((p) => searchJenjang === "Semua" || p.jenjang === searchJenjang)
      .filter((p) => searchProvince === "Semua" || p.province === searchProvince)
      .filter(
        (p) =>
          term === "" ||
          p.major.name.toLowerCase().includes(term) ||
          p.campus.name.toLowerCase().includes(term) ||
          p.campus.short.toLowerCase().includes(term) ||
          p.campus.city.toLowerCase().includes(term) ||
          p.province.toLowerCase().includes(term),
      )
      .sort((a, b) => {
        if (searchSort === "nama") {
          return (
            a.major.name.localeCompare(b.major.name) || a.campus.short.localeCompare(b.campus.short)
          );
        }
        if (searchSort === "diminati") return b.demand - a.demand;
        const av = searchPath === "SNBT" ? a.major.snbt : a.major.rapor;
        const bv = searchPath === "SNBT" ? b.major.snbt : b.major.rapor;
        return searchSort === "ketat" ? bv - av : av - bv;
      });
  }, [searchJenjang, searchPath, searchProvince, searchQ, searchSort, searchType]);

  const rankedList = useMemo(() => {
    const base = ALL_PROGRAMS.filter(
      (p) => rankType === "Semua" || p.campus.type === rankType,
    ).filter((p) => rankJenjang === "Semua" || p.jenjang === rankJenjang);
    const score = (p: ProgramEntry) => (rankPath === "SNBT" ? p.major.snbt : p.major.rapor);
    return {
      popular: [...base].sort((a, b) => b.demand - a.demand).slice(0, 10),
      tightest: [...base].sort((a, b) => score(b) - score(a)).slice(0, 10),
    };
  }, [rankJenjang, rankPath, rankType]);

  const comparedPrograms = useMemo(
    () =>
      compareIds
        .map((id) => ALL_PROGRAMS.find((p) => p.id === id))
        .filter((p): p is ProgramEntry => Boolean(p)),
    [compareIds],
  );

  const bestSnbtTarget = comparedPrograms.length
    ? Math.min(...comparedPrograms.map((p) => p.major.snbt))
    : null;
  const bestRaporTarget = comparedPrograms.length
    ? Math.min(...comparedPrograms.map((p) => p.major.rapor))
    : null;

  const raporDiff = rapor !== null && major ? Number((rapor - major.rapor).toFixed(1)) : null;
  const snbtDiff = latestAvg !== null && major ? latestAvg - major.snbt : null;

  const showProgramPicker = activeTab === "snbt" || activeTab === "snbp" || activeTab === "saran";

  const snbtPriorityAll = useMemo(() => {
    if (!latest || !major) return [];
    return SUBTEST_IDS.map((id) => ({
      id,
      score: latest.scores[id],
      gap: major.snbt - latest.scores[id],
    })).sort((a, b) => b.gap - a.gap);
  }, [latest, major]);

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
          Pantau peluang SNBT & SNBP, saran belajar terarah, detail nilai masuk, pencarian, hingga
          perbandingan prodi.
        </p>
      </div>

      <PillTabs
        label="Sub-navigasi Analisis PTN"
        items={navTabs}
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
                onClick={() => toggleCompare(currentId, `${campus.short} — ${major.name}`)}
              >
                <Scale className="size-3.5" />
                {compareIds.includes(currentId) ? "Di Bandingkan" : "Bandingkan"}
              </Button>
              <Button
                type="button"
                size="sm"
                className="rounded-full"
                onClick={() => setActiveTab("detail")}
              >
                Detail <ArrowRight className="size-3.5" />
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
              {(() => {
                const st = snbtStatus(snbtResult.safe, snbtResult.gap);
                return (
                  <section className="card-surface space-y-5 p-4 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-muted-foreground">
                          Prodi pilihan · {latest.name}
                        </p>
                        <h2 className="mt-0.5 text-xl font-extrabold text-foreground sm:text-2xl">
                          {major.name}
                        </h2>
                        <p className="text-sm text-muted-foreground">
                          {campus.name} ({campus.short}) · {currentJenjang} · {campus.city}
                        </p>
                      </div>
                      <StatusPill kind={st.kind} className="px-4 py-1.5 text-xs">
                        {st.label}
                      </StatusPill>
                    </div>

                    <TargetVsYouTrack
                      label="Posisi skor kamu dibanding target prodi"
                      min={Math.max(200, Math.min(latestAvg, major.snbt) - 100)}
                      max={Math.min(1000, Math.max(latestAvg, major.snbt) + 100)}
                      current={latestAvg}
                      target={major.snbt}
                    />

                    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                      <StatTile
                        label="Skor kamu"
                        value={snbtResult.average}
                        hint={data.isDemo ? "Data contoh" : latest.date}
                        className="border-t-4 border-t-[#2563EB]"
                      />
                      <StatTile
                        label="Skor target"
                        value={major.snbt}
                        hint="Estimasi skor aman"
                        className="border-t-4 border-t-[#1E3A8A]"
                      />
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
                        hint={snbtResult.safe ? "Melampaui target" : "Poin ke target"}
                        className="border-t-4 border-t-amber-400"
                      />
                      <StatTile
                        label="Keketatan"
                        value={<SelectivityBadge level={level} />}
                        hint={SELECTIVITY_META[level].desc}
                        className="border-t-4 border-t-sky-400"
                      />
                    </div>
                  </section>
                );
              })()}

              <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <Panel
                  title="Radar 7 subtes"
                  desc="Perbandingan profil skor terakhirmu terhadap target prodi."
                >
                  <SubtestRadarChart
                    scores={latest.scores}
                    target={major.snbt}
                    targetLabel={`Target ${major.snbt}`}
                  />
                  <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs font-semibold text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full bg-[#2563EB]" /> Skormu
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="size-2.5 rounded-full bg-amber-400" /> Target prodi
                    </span>
                  </div>
                </Panel>

                <Panel
                  title="Skor kamu vs target per subtes"
                  desc="Garis biru tua menunjukkan target; batang hijau berarti sudah melampaui."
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
                              className="absolute -top-0.5 h-4 w-0.5 bg-[#1E3A8A]"
                              style={{ left: `${targetPct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Panel>
              </div>

              <Panel
                title="Urutan prioritas belajar"
                desc="Diurutkan dari selisih terbesar agar waktu belajarmu memberi dampak paling cepat."
                action={
                  <Button
                    type="button"
                    size="sm"
                    className="rounded-full"
                    onClick={() => setActiveTab("saran")}
                  >
                    Lihat Saran Belajar →
                  </Button>
                }
              >
                <ol className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {snbtPriorityAll.slice(0, 3).map((item, idx) => (
                    <li
                      key={item.id}
                      className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50/50 p-3.5"
                    >
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-xs font-extrabold text-white">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-foreground">
                          {item.id} · {SUBTESTS[item.id].name}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-amber-900">
                          {item.gap > 0
                            ? `Kurang ${item.gap} poin dari target`
                            : `Sudah unggul ${Math.abs(item.gap)} poin`}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Panel>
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
        <div className="space-y-5">
          {/* Kartu ringkasan atas: Status Eligible, Pilihan 1, Pilihan 2 */}
          <section className="grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] p-4 text-white shadow-card">
              <p className="text-[11px] font-bold uppercase tracking-wide text-sky-100">
                Status Eligible
              </p>
              <p className="mt-1 text-xl font-extrabold">
                {snbpResult
                  ? snbpResult.zone === "hijau"
                    ? "Peluang Kuat"
                    : snbpResult.zone === "aman"
                      ? "Cukup Seimbang"
                      : "Perlu Strategi"
                  : "Lengkapi Nilai"}
              </p>
              <Link
                to="/kuota-sekolah"
                className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-amber-300 underline-offset-2 hover:underline"
              >
                Cek kuota sekolah <ArrowRight className="size-3" />
              </Link>
            </div>

            {[
              { title: "Pilihan 1", opt: order?.first },
              { title: "Pilihan 2", opt: order?.second },
            ].map(({ title, opt }) => (
              <div
                key={title}
                className="card-surface flex flex-col justify-between gap-2 border-l-4 border-l-[#2563EB] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-muted-foreground">
                    {title}
                  </p>
                  {opt ? (
                    <StatusPill kind={ZONE_PILL[opt.zone]}>{ZONES[opt.zone]}</StatusPill>
                  ) : null}
                </div>
                <p className="truncate text-sm font-bold text-foreground">
                  {opt?.label ?? "Belum tersedia"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {opt
                    ? `Indikator peluang ${opt.chance}% · Rapor acuan ${opt.estimate}`
                    : "Isi nilai mapel pendukung untuk saran pilihan."}
                </p>
              </div>
            ))}
          </section>

          <div className="grid gap-5 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)]">
            <Panel
              title="Data rapor & konteks sekolah"
              desc="Lengkapi dua mapel pendukung agar posisi peluang SNBP lebih jelas."
            >
              <div className="space-y-4">
                <div className="rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-sky-50 p-4">
                  <p className="text-xs font-semibold text-[#1E3A8A]">
                    Rata-rata rapor dari SNBP Tracker
                  </p>
                  <p
                    className="mt-0.5 text-3xl font-extrabold tabular-nums text-[#2563EB]"
                    data-testid="analysis-rapor"
                  >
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
                    className="mt-2 inline-block text-xs font-bold text-[#2563EB] underline"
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
              desc="Posisi target rapor dibanding nilai kamu beserta target TKA skala 0–800."
            >
              <div className="space-y-4" aria-live="polite">
                {snbpResult && rapor !== null ? (
                  <>
                    <div
                      className={cn(
                        "rounded-2xl border p-5 shadow-xs",
                        ZONE_STYLE[snbpResult.zone],
                      )}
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
                                ? "text-[#1E3A8A]"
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
                    </div>

                    <TargetVsYouTrack
                      label="Bar posisi target rapor vs skor akhir kamu"
                      min={Math.max(60, Math.min(rapor, major.rapor) - 8)}
                      max={Math.min(100, Math.max(rapor, major.rapor) + 6)}
                      current={rapor}
                      target={major.rapor}
                    />

                    <div className="grid grid-cols-3 gap-2.5">
                      <StatTile label="Rapor kamu" value={rapor} />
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
                      <StatTile
                        label="Target TKA"
                        value={tkaRef ? `${tkaRef.min}–${tkaRef.max}` : "—"}
                        hint="Skala 0–800"
                      />
                    </div>
                  </>
                ) : (
                  <EmptyState
                    icon={<ChartNoAxesCombined />}
                    title="Lengkapi rapor dan 2 mapel pendukung"
                    desc="Isi kedua nilai mapel pendukung (0–100) untuk melihat indikator peluang dan alternatif prodi."
                  />
                )}
              </div>
            </Panel>
          </div>

          {/* Alternatif Prodi dengan Peluang Lebih Baik */}
          <Panel
            title="Alternatif Prodi dengan Peluang Lebih Baik"
            desc="Opsi prodi lain di katalog yang punya indikator peluang lebih tinggi dari pilihan aktifmu."
          >
            {betterAlternatives.length ? (
              <div className="grid gap-3 md:grid-cols-2">
                {betterAlternatives.map((alt) => (
                  <div
                    key={alt.id}
                    className="card-surface flex items-center justify-between gap-3 p-3.5"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <StatusPill kind={ZONE_PILL[alt.zone]}>{ZONES[alt.zone]}</StatusPill>
                        <span className="text-[11px] font-semibold text-muted-foreground">
                          Target rapor {alt.estimate}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-sm font-bold text-foreground">
                        {alt.major.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {alt.campus.name} ({alt.campus.short})
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <span className="text-xl font-extrabold tabular-nums text-[#2563EB]">
                        {alt.chance}%
                      </span>
                      <div className="flex gap-1">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="h-7 rounded-full px-2.5 text-[11px]"
                          onClick={() => openProgram(alt.campus, alt.major, "detail")}
                        >
                          Detail
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          className="h-7 rounded-full px-2.5 text-[11px]"
                          onClick={() => openProgram(alt.campus, alt.major, "snbp")}
                        >
                          Pilih
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                {snbpResult
                  ? "Pilihan aktifmu sudah berada di kelompok peluang tertinggi di katalog ini!"
                  : "Isi nilai rapor dan kedua mapel pendukung di atas untuk menampilkan alternatif prodi terbaik."}
              </p>
            )}
          </Panel>
        </div>
      ) : null}

      {/* 3. SARAN BELAJAR */}
      {activeTab === "saran" && campus && major ? (
        <div className="space-y-5">
          {snbtResult && latest && latestAvg !== null ? (
            <Panel
              title="Saran Belajar Terstruktur"
              desc={`Disusun untuk target ${major.name} — ${campus.short}`}
            >
              <div className="space-y-6">
                <section className="space-y-2 rounded-2xl border border-blue-100 bg-blue-50/40 p-4">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1E3A8A]">
                    Kondisi saat ini
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground">
                    Rata-rata tryout terakhirmu adalah <strong>{latestAvg}</strong> ({latest.name}).
                    Subtes terkuatmu yaitu{" "}
                    <strong>
                      {sortedSubtests[0]
                        ? `${SUBTESTS[sortedSubtests[0].id].name} (${sortedSubtests[0].score})`
                        : "—"}
                    </strong>
                    {sortedSubtests[1]
                      ? ` dan ${SUBTESTS[sortedSubtests[1].id].name} (${sortedSubtests[1].score})`
                      : ""}
                    . Subtes yang paling perlu dorongan adalah{" "}
                    <strong>
                      {sortedSubtests.at(-1)
                        ? `${SUBTESTS[sortedSubtests.at(-1)!.id].name} (${sortedSubtests.at(-1)!.score})`
                        : "—"}
                    </strong>
                    .
                  </p>
                </section>

                <section className="space-y-2 rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                    Peluang di pilihanmu
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground">
                    Untuk <strong>{major.name}</strong> di <strong>{campus.name}</strong>, estimasi
                    skor aman berada di angka <strong>{major.snbt}</strong> dengan kategori{" "}
                    <strong>{SELECTIVITY_META[level].label}</strong>.{" "}
                    {snbtResult.safe
                      ? "Skormu sudah berada di zona Aman—pertahankan ritme latihan dan simulasi berwaktu."
                      : `Jarak ke target sekitar ${snbtResult.gap} poin. Dengan fokus pada subtes berdampak terbesar di bawah ini, kamu bisa memangkas selisih lebih efisien.`}
                  </p>
                  {order?.second ? (
                    <p className="text-xs text-muted-foreground">
                      Rekomendasi cadangan jalur rapor: <strong>{order.second.label}</strong> (
                      {ZONES[order.second.zone]}).
                    </p>
                  ) : null}
                </section>

                <section className="space-y-3">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1E3A8A]">
                    Rencana belajar (prioritas dampak terbesar)
                  </h3>
                  {snbtResult.priorities.length ? (
                    <ol className="space-y-3">
                      {snbtResult.priorities.map((s, idx) => (
                        <li
                          key={s.id}
                          className="flex gap-3 rounded-2xl border border-border bg-card p-4 shadow-2xs"
                        >
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-xs font-extrabold text-white">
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
                      Semua subtesmu sudah melampaui estimasi target prodi ini. Lanjutkan tryout
                      berkala untuk menjaga konsistensi.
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
            <Panel title="Saran Belajar Terstruktur">
              <EmptyState
                icon={<Sparkles />}
                title="Masukkan skor tryout terlebih dulu"
                desc="Rencana belajar disusun otomatis berdasarkan selisih terbesar tiap subtes terhadap target prodimu."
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
            eyebrow={`${currentJenjang} · ${campus.type} · ${campus.city}`}
            title={major.name}
            desc={`${campus.name} (${campus.short}) — Estimasi keketatan: ${SELECTIVITY_META[level].label}.`}
            actions={
              <>
                <Button
                  type="button"
                  variant="cta"
                  className="rounded-full"
                  onClick={saveAsPrimary}
                >
                  {isSavedTarget ? (
                    <>
                      <BookmarkCheck /> Tersimpan
                    </>
                  ) : (
                    <>
                      <BookmarkPlus /> Simpan
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  className="rounded-full"
                  onClick={() => toggleCompare(currentId, `${campus.short} — ${major.name}`)}
                >
                  <Scale className="size-4" />
                  {compareIds.includes(currentId) ? "Sudah Dibandingkan" : "Bandingkan"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-full border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                  onClick={() => setActiveTab("snbt")}
                >
                  <Calculator className="size-4" /> Hitung Peluang
                </Button>
              </>
            }
          />

          <section className="space-y-3">
            <h2 className="text-lg font-extrabold text-foreground">Target Nilai Masuk</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <StatTile
                label="Target Nilai Rapor SNBP"
                value={major.rapor}
                hint="Skala 0–100 (estimasi aman)"
                className="border-t-4 border-t-[#1E3A8A]"
              />
              <StatTile
                label="Target Nilai TKA"
                value={tkaRef ? `${tkaRef.min}–${tkaRef.max}` : "—"}
                hint="Skala 0–800 (rentang acuan)"
                className="border-t-4 border-t-[#2563EB]"
              />
              <StatTile
                label="Target Skor UTBK SNBT"
                value={major.snbt}
                hint="Skala 0–1000 (estimasi aman)"
                className="border-t-4 border-t-amber-400"
              />
            </div>
          </section>

          <div className="grid gap-5 lg:grid-cols-2">
            <Panel
              title="Posisi profilmu saat ini"
              desc="Visual cepat sebaran skor tryout terakhirmu dibanding target UTBK prodi ini."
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
                  Hasil SNBT
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => setActiveTab("snbp")}
                >
                  Hasil SNBP
                </Button>
              </div>
            </Panel>

            <Panel
              title={`Prodi lain di ${campus.short}`}
              desc="Klik salah satu prodi untuk langsung melihat detail dan target nilai masuknya."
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
                          ? "border-[#2563EB] bg-blue-50/70"
                          : "border-border bg-card hover:bg-muted/50",
                      )}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-foreground">
                          {getJenjang(m.name)} · {m.name}
                        </p>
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
            desc="Jelajahi program studi PTN, Vokasi, dan PTS lalu bandingkan target skor serta tingkat keketatannya."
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
                <p className="text-xl font-extrabold tabular-nums">{PROVINCES.length}</p>
                <p className="text-[11px] opacity-85">Provinsi</p>
              </div>
            </div>
          </PageHero>

          <section className="card-surface space-y-4 p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-2">
              {(["SNBP", "SNBT"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  aria-pressed={searchPath === p}
                  onClick={() => setSearchPath(p)}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-1.5 text-xs font-extrabold transition-colors",
                    searchPath === p
                      ? "border-[#1E3A8A] bg-[#1E3A8A] text-white"
                      : "border-border bg-card text-muted-foreground hover:bg-accent",
                  )}
                >
                  {p}
                </button>
              ))}
              <div className="ml-auto flex flex-wrap gap-1.5">
                {(["sangat-ketat", "ketat", "sedang", "longgar"] as const).map((k) => (
                  <SelectivityBadge key={k} level={k} />
                ))}
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
              <div className="relative md:col-span-2 lg:col-span-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={searchQ}
                  onChange={(e) => setSearchQ(e.target.value)}
                  placeholder="Cari jurusan atau kampus…"
                  aria-label="Cari jurusan atau kampus"
                  className="h-10 bg-card pl-9"
                />
              </div>
              <Select value={searchProvince} onValueChange={setSearchProvince}>
                <SelectTrigger className="h-10">
                  <SelectValue placeholder="Provinsi/Kota" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Semua">Semua provinsi</SelectItem>
                  {PROVINCES.map((prov) => (
                    <SelectItem key={prov} value={prov}>
                      {prov}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={searchJenjang}
                onValueChange={(v) => {
                  if (v === "Semua" || v === "S1" || v === "D4" || v === "D3") setSearchJenjang(v);
                }}
              >
                <SelectTrigger className="h-10">
                  <SelectValue placeholder="Jenjang" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Semua">Semua jenjang</SelectItem>
                  <SelectItem value="S1">S1</SelectItem>
                  <SelectItem value="D4">D4</SelectItem>
                  <SelectItem value="D3">D3</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={searchType}
                onValueChange={(v) => {
                  if (v === "Semua" || v === "PTN" || v === "PTS" || v === "Vokasi")
                    setSearchType(v);
                }}
              >
                <SelectTrigger className="h-10">
                  <SelectValue placeholder="Jenis" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Semua">Semua jenis</SelectItem>
                  <SelectItem value="PTN">PTN</SelectItem>
                  <SelectItem value="Vokasi">Vokasi</SelectItem>
                  <SelectItem value="PTS">PTS</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={searchSort}
                onValueChange={(v) => {
                  if (v === "ketat" || v === "longgar" || v === "diminati" || v === "nama")
                    setSearchSort(v);
                }}
              >
                <SelectTrigger className="h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ketat">Paling ketat</SelectItem>
                  <SelectItem value="diminati">Paling diminati</SelectItem>
                  <SelectItem value="longgar">Lebih terjangkau</SelectItem>
                  <SelectItem value="nama">Nama A–Z</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-semibold text-muted-foreground">Cepat:</span>
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSearchQ(searchQ === topic ? "" : topic)}
                  className={cn(
                    "cursor-pointer rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors",
                    searchQ === topic
                      ? "border-[#2563EB] bg-blue-50 text-[#1E3A8A]"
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
              desc="Coba ubah kata kunci atau reset filter provinsi, jenjang, dan jenis kampus."
              action={
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  onClick={() => {
                    setSearchQ("");
                    setSearchProvince("Semua");
                    setSearchJenjang("Semua");
                    setSearchType("Semua");
                  }}
                >
                  Reset pencarian
                </Button>
              }
            />
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredPrograms.map((p) => {
                const inCompare = compareIds.includes(p.id);
                return (
                  <article
                    key={p.id}
                    className="card-surface card-lift flex flex-col justify-between gap-3 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-base font-bold text-foreground">
                          {p.major.name}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-[#2563EB]">
                          {p.campus.name} ({p.campus.short})
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="size-3" /> {p.jenjang} · {p.campus.city}, {p.province}{" "}
                          · {p.campus.type}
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
                          variant={inCompare ? "secondary" : "outline"}
                          size="sm"
                          className="h-8 rounded-full text-xs"
                          onClick={() => toggleCompare(p.id, `${p.campus.short} — ${p.major.name}`)}
                        >
                          <Scale className="size-3" /> {inCompare ? "Batal" : "Banding"}
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="h-8 rounded-full text-xs"
                          onClick={() =>
                            openProgram(p.campus, p.major, searchPath === "SNBT" ? "snbt" : "snbp")
                          }
                        >
                          Peluang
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
                );
              })}
            </div>
          )}
        </div>
      ) : null}

      {/* 6. PERINGKAT */}
      {activeTab === "peringkat" ? (
        <div className="space-y-5">
          <PageHero
            tone="blue"
            eyebrow="Top 10 Nasional Katalog"
            title="Peringkat Prodi"
            highlight="Estimasi"
            desc="Pantau prodi paling diminati dan paling ketat berdasarkan estimasi persaingan historis."
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(["SNBP", "SNBT"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  aria-pressed={rankPath === p}
                  onClick={() => setRankPath(p)}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-1.5 text-sm font-extrabold transition-colors",
                    rankPath === p
                      ? "border-[#1E3A8A] bg-[#1E3A8A] text-white shadow-xs"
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
                      ? "border-[#2563EB] bg-blue-50 text-[#1E3A8A]"
                      : "border-border bg-card text-muted-foreground hover:bg-muted",
                  )}
                >
                  {t}
                </button>
              ))}
              {(["Semua", "S1", "D4", "D3"] as const).map((j) => (
                <button
                  key={j}
                  type="button"
                  aria-pressed={rankJenjang === j}
                  onClick={() => setRankJenjang(j)}
                  className={cn(
                    "cursor-pointer rounded-full border px-3 py-1 text-xs font-bold transition-colors",
                    rankJenjang === j
                      ? "border-amber-400 bg-amber-100 text-amber-950"
                      : "border-border bg-card text-muted-foreground hover:bg-muted",
                  )}
                >
                  {j}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {[
              {
                title: "Paling Diminati",
                desc: `Estimasi prodi dengan minat pendaftar tinggi (${rankPath}).`,
                icon: <Flame className="size-4 text-amber-500" />,
                mode: "popular" as const,
                rows: rankedList.popular,
              },
              {
                title: "Paling Ketat",
                desc: `10 prodi dengan estimasi ${rankPath} tertinggi.`,
                icon: <Trophy className="size-4 text-[#2563EB]" />,
                mode: "tightest" as const,
                rows: rankedList.tightest,
              },
            ].map((board) => (
              <Panel key={board.title} title={board.title} desc={board.desc} action={board.icon}>
                {board.rows.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Tidak ada prodi untuk kombinasi filter ini.
                  </p>
                ) : (
                  <ol className="space-y-2.5">
                    {board.rows.map((p, idx) => (
                      <li key={p.id}>
                        <button
                          type="button"
                          onClick={() => openProgram(p.campus, p.major, "detail")}
                          className="flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-border/80 bg-card p-3 text-left transition-colors hover:border-[#2563EB]/40 hover:bg-blue-50/40"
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
                              {p.campus.name} ({p.campus.short}) · {p.jenjang} · {p.campus.type}
                            </p>
                          </div>
                          <div className="shrink-0 text-right">
                            {board.mode === "popular" ? (
                              <SelectivityBadge level={p.level} />
                            ) : (
                              <>
                                <p className="text-base font-extrabold tabular-nums text-[#2563EB]">
                                  {rankPath === "SNBT" ? p.major.snbt : p.major.rapor}
                                </p>
                                <p className="text-[10px] font-semibold text-muted-foreground">
                                  {rankPath === "SNBT" ? "skor" : "rapor"}
                                </p>
                              </>
                            )}
                          </div>
                        </button>
                      </li>
                    ))}
                  </ol>
                )}
              </Panel>
            ))}
          </div>
        </div>
      ) : null}

      {/* 7. BANDINGKAN */}
      {activeTab === "bandingkan" ? (
        <div className="space-y-5">
          <PageHero
            tone="blue"
            eyebrow="Perbandingan Berdampingan"
            title="Bandingkan"
            highlight="Prodi"
            desc="Lihat target rapor, skor SNBT, rentang TKA (0–800), dan tingkat keketatan hingga 4 prodi sekaligus."
          >
            <div className="grid max-w-xl grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl bg-card/15 px-3 py-2">
                <p className="text-xl font-extrabold tabular-nums">{comparedPrograms.length}/4</p>
                <p className="text-[11px] opacity-85">Prodi aktif</p>
              </div>
              <div className="rounded-2xl bg-card/15 px-3 py-2">
                <p className="text-xl font-extrabold">SNBP·SNBT</p>
                <p className="text-[11px] opacity-85">Sekaligus</p>
              </div>
              <div className="rounded-2xl bg-amber-300/90 px-3 py-2 text-amber-950">
                <p className="text-xl font-extrabold">Hijau</p>
                <p className="text-[11px] font-bold">Paling terjangkau</p>
              </div>
            </div>
          </PageHero>

          <section className="card-surface flex flex-wrap items-center gap-3 p-4">
            <div className="min-w-[220px] flex-1">
              <Select value={addCompareId} onValueChange={setAddCompareId}>
                <SelectTrigger className="h-10 bg-card">
                  <SelectValue placeholder="Pilih prodi untuk ditambahkan…" />
                </SelectTrigger>
                <SelectContent>
                  {ALL_PROGRAMS.filter((p) => !compareIds.includes(p.id)).map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.campus.short} — {p.major.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button
              type="button"
              className="rounded-full"
              disabled={!addCompareId || compareIds.length >= 4}
              onClick={() => {
                if (!addCompareId) return;
                const found = ALL_PROGRAMS.find((p) => p.id === addCompareId);
                toggleCompare(
                  addCompareId,
                  found ? `${found.campus.short} — ${found.major.name}` : undefined,
                );
                setAddCompareId("");
              }}
            >
              + Tambah
            </Button>
            {compareIds.length > 0 ? (
              <Button
                type="button"
                variant="outline"
                className="rounded-full"
                onClick={() => setCompareIds([])}
              >
                <Trash2 className="size-4" /> Kosongkan
              </Button>
            ) : null}
          </section>

          {comparedPrograms.length === 0 ? (
            <Panel title="Bandingkan Prodi">
              <EmptyState
                icon={<Scale />}
                title="Belum ada prodi yang dibandingkan"
                desc="Tambahkan hingga 4 prodi lewat menu di atas atau klik tombol Bandingkan di tab Cari Prodi."
                action={
                  <Button
                    type="button"
                    className="rounded-full"
                    onClick={() => setActiveTab("cari")}
                  >
                    Cari Prodi
                  </Button>
                }
              />
            </Panel>
          ) : (
            <div className="card-surface overflow-x-auto p-2 sm:p-4">
              <table className="w-full min-w-[640px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="w-44 p-3 text-left text-xs font-extrabold uppercase tracking-wide text-muted-foreground">
                      Aspek
                    </th>
                    {comparedPrograms.map((p) => (
                      <th key={p.id} className="p-3 text-left align-top">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-extrabold text-foreground">{p.major.name}</p>
                            <p className="text-xs font-semibold text-[#2563EB]">
                              {p.campus.short} · {p.campus.city}
                            </p>
                          </div>
                          <button
                            type="button"
                            aria-label={`Hapus ${p.major.name}`}
                            onClick={() =>
                              toggleCompare(p.id, `${p.campus.short} — ${p.major.name}`)
                            }
                            className="cursor-pointer rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                          >
                            <X className="size-4" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  <tr>
                    <td className="p-3 font-semibold text-muted-foreground">Kampus</td>
                    {comparedPrograms.map((p) => (
                      <td key={p.id} className="p-3 font-medium text-foreground">
                        {p.campus.name}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-muted-foreground">Jenjang & Jenis</td>
                    {comparedPrograms.map((p) => (
                      <td key={p.id} className="p-3">
                        <span className="font-semibold text-foreground">{p.jenjang}</span> ·{" "}
                        <span className="text-muted-foreground">{p.campus.type}</span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-muted-foreground">Keketatan</td>
                    {comparedPrograms.map((p) => (
                      <td key={p.id} className="p-3">
                        <SelectivityBadge level={p.level} />
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-muted-foreground">Target Skor SNBT</td>
                    {comparedPrograms.map((p) => {
                      const best = bestSnbtTarget !== null && p.major.snbt === bestSnbtTarget;
                      return (
                        <td
                          key={p.id}
                          className={cn(
                            "p-3 font-extrabold tabular-nums",
                            best ? "bg-emerald-50/70 text-emerald-700" : "text-foreground",
                          )}
                        >
                          {p.major.snbt}
                          {latestAvg !== null ? (
                            <span className="ml-1.5 text-xs font-semibold text-muted-foreground">
                              ({latestAvg - p.major.snbt >= 0 ? "+" : ""}
                              {latestAvg - p.major.snbt})
                            </span>
                          ) : null}
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-muted-foreground">Target Rapor SNBP</td>
                    {comparedPrograms.map((p) => {
                      const best = bestRaporTarget !== null && p.major.rapor === bestRaporTarget;
                      return (
                        <td
                          key={p.id}
                          className={cn(
                            "p-3 font-extrabold tabular-nums",
                            best ? "bg-emerald-50/70 text-emerald-700" : "text-foreground",
                          )}
                        >
                          {p.major.rapor}
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-muted-foreground">Rentang TKA (0–800)</td>
                    {comparedPrograms.map((p) => {
                      const band = tkaBand(p.major.rapor, "sedang");
                      return (
                        <td key={p.id} className="p-3 font-bold tabular-nums text-[#1E3A8A]">
                          {band.min}–{band.max}
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-muted-foreground">Aksi cepat</td>
                    {comparedPrograms.map((p) => (
                      <td key={p.id} className="p-3">
                        <div className="flex flex-wrap gap-1.5">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            className="h-7 rounded-full text-xs"
                            onClick={() => openProgram(p.campus, p.major, "detail")}
                          >
                            Detail
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            className="h-7 rounded-full text-xs"
                            onClick={() => openProgram(p.campus, p.major, "snbt")}
                          >
                            Hitung
                          </Button>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : null}

      <InfoNote>
        <strong>Simulasi, bukan prediksi kelulusan resmi.</strong> {CAMPUS_DISCLAIMER} Informasi
        peringkat minat merupakan indeks perkiraan katalog, bukan angka resmi SNPMB.
      </InfoNote>

      <SkulingCTA>
        Maksimalkan persiapanmu lewat Tryout Skuling. Evaluasi hasil, perkuat subtes prioritas, dan
        gunakan kode <SkulingCode /> untuk diskon <strong>10%</strong>.
      </SkulingCTA>
    </div>
  );
}
