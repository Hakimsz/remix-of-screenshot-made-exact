import { useMemo, useState } from "react";
import { Mascot } from "@/components/mascot";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  Download,
  Pencil,
  Share2,
  Sparkles,
  Target as TargetIcon,
  TrendingUp,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";

import { EmptyState, Panel, SubtestBadge } from "@/components/page-bits";
import { CopyCodeButton, SkulingCode } from "@/components/skuling";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useNow } from "@/hooks/use-now";
import {
  countdown,
  latestTryout,
  overallRaporAverage,
  scoreGap,
  sortTryouts,
  tryoutAverage,
  weakestSubtests,
} from "@/lib/calc";
import { emptyData } from "@/lib/demo-data";
import { fmt, formatDate } from "@/lib/format";
import { renderShareCard } from "@/lib/share-card";
import { useStore } from "@/lib/store";
import { EXAM_LABELS, SKULING_URL, SUBTESTS, type AppData, type ExamKey } from "@/lib/types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Sobat PTN" },
      {
        name: "description",
        content:
          "Pantau countdown SNBP, SNBT & TKA, gap skor ke kampus impian, dan subtes terlemahmu dalam satu dashboard.",
      },
      { property: "og:title", content: "Dashboard — Sobat PTN" },
      {
        property: "og:description",
        content:
          "Countdown ujian, gap skor ke kampus impian, dan rekomendasi belajar otomatis untuk pejuang PTN.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const EXAM_KEYS: ExamKey[] = ["snbp", "snbt", "tka"];

function DashboardTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value?: number }>;
  label?: string;
}) {
  if (!active || !payload?.length || payload[0]?.value == null) return null;
  return (
    <div className="rounded-xl border border-indigo-200 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur">
      <p className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-0.5 flex items-center gap-1.5 text-base font-extrabold tabular-nums text-indigo-700">
        <span className="size-2 rounded-full bg-indigo-500" />
        {payload[0].value}
      </p>
    </div>
  );
}

function Dashboard() {
  const { data, update, replace } = useStore();
  const now = useNow();
  const [datesOpen, setDatesOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const target = data.targets.find((t) => t.id === data.primaryTargetId) ?? data.targets[0] ?? null;
  const rapor = overallRaporAverage(data.subjects);
  const last = latestTryout(data.tryouts);
  const lastScore = last ? tryoutAverage(last) : null;
  const weak = weakestSubtests(data.tryouts);
  const snbtGap = target ? scoreGap(lastScore, target.snbt) : null;
  const raporGap = target ? scoreGap(rapor, target.rapor) : null;

  const exams = EXAM_KEYS.map((key) => ({
    key,
    label: EXAM_LABELS[key],
    date: data.exams[key],
    cd: countdown(data.exams[key], now),
  }));
  const nextExam =
    exams
      .filter((e) => e.cd.valid && !e.cd.passed)
      .sort((a, b) => a.date.localeCompare(b.date))[0] ?? null;

  const chartData = useMemo(
    () => sortTryouts(data.tryouts).map((t) => ({ name: t.name, skor: tryoutAverage(t) })),
    [data.tryouts],
  );

  return (
    <div className="space-y-5">
      {data.isDemo ? (
        <div className="flex flex-col gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="min-w-0 text-sm text-foreground">
            <Sparkles className="mr-1.5 inline size-4 text-indigo-600" />
            Kamu sedang melihat <strong>data contoh</strong>. Hapus dengan satu klik lalu isi datamu
            sendiri.
          </p>
          <div className="flex shrink-0 gap-2">
            <Button
              size="sm"
              className="rounded-full"
              onClick={() => {
                replace({ ...emptyData(), exams: data.exams, pomodoro: data.pomodoro });
                toast.success("Data contoh dihapus. Yuk mulai isi datamu!");
              }}
            >
              Hapus data contoh
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="rounded-full bg-white"
              onClick={() => update((d) => ({ ...d, isDemo: false }))}
            >
              Pakai data ini
            </Button>
          </div>
        </div>
      ) : null}

      <section className="bg-hero relative overflow-hidden rounded-2xl p-5 text-primary-foreground shadow-lg sm:p-7">
        <div className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-sky-400/20 blur-xl" />
        <div className="pointer-events-none absolute -bottom-24 right-24 size-48 rounded-full bg-amber-300/20 blur-xl" />
        <Mascot className="pointer-events-none absolute right-5 top-1/2 hidden h-28 -translate-y-1/2 sm:inline-flex lg:right-8 lg:h-32" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:pr-36 lg:pr-44">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-sky-200">🎯 Target utama kamu</p>
            {target ? (
              <>
                <h1 className="mt-1 text-2xl font-extrabold sm:text-4xl">{target.campus}</h1>
                <p className="mt-1 text-base font-semibold text-amber-300 sm:text-lg">
                  {target.major}
                </p>
              </>
            ) : (
              <>
                <h1 className="mt-1 text-2xl font-extrabold sm:text-4xl">
                  Belum ada kampus impian
                </h1>
                <p className="mt-1 text-sm text-primary-foreground/80">
                  Pilih target dulu supaya gap skormu bisa dihitung.
                </p>
              </>
            )}
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button
              variant="cta"
              className="rounded-full shadow-sm"
              onClick={() => setShareOpen(true)}
              disabled={!target}
            >
              <Share2 /> Share ke IG Story
            </Button>
            <Button asChild variant="secondary" className="rounded-full">
              <Link to="/target">
                <TargetIcon /> {target ? "Ganti target" : "Pilih target"}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section aria-label="Countdown ujian">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-base font-bold sm:text-lg">⏳ Countdown ujian</h2>
          <Button
            variant="ghost"
            size="sm"
            className="rounded-full"
            onClick={() => setDatesOpen(true)}
          >
            <Pencil /> Edit tanggal
          </Button>
        </div>
        <p className="mb-3 text-xs text-muted-foreground">
          Tanggal awal adalah contoh — sesuaikan dengan jadwal resmi terbaru.
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {exams.map((e, i) => (
            <div key={e.key} className="card-surface relative overflow-hidden p-4">
              <div
                className={`absolute inset-y-0 left-0 w-1.5 ${
                  i === 0 ? "bg-emerald-500" : i === 1 ? "bg-indigo-600" : "bg-sky-500"
                }`}
              />
              <div className="flex items-center justify-between pl-2">
                <span className="text-sm font-bold text-primary">{e.label}</span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <CalendarDays className="size-3.5" /> {formatDate(e.date)}
                </span>
              </div>
              {e.cd.passed || !e.cd.valid ? (
                <p className="mt-3 pl-2 text-lg font-bold text-muted-foreground">
                  {e.cd.valid ? "Sudah lewat — perbarui tanggal" : "Atur tanggal dulu"}
                </p>
              ) : (
                <p className="mt-2 pl-2">
                  <span className="text-4xl font-extrabold tabular-nums text-foreground">
                    {e.cd.days}
                  </span>
                  <span className="ml-1.5 text-sm font-semibold text-muted-foreground">hari</span>
                  <span className="ml-2 text-sm tabular-nums text-muted-foreground">
                    {e.cd.hours} jam {e.cd.minutes} menit
                  </span>
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="📊 Cek gap skor" desc="Posisimu sekarang dibanding estimasi aman kampus impian.">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-3">
              <p className="text-xs font-semibold text-emerald-800">Rata-rata rapor</p>
              <p className="mt-1 text-2xl font-extrabold tabular-nums text-emerald-700">
                {fmt(rapor, 1)}
              </p>
            </div>
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-3">
              <p className="text-xs font-semibold text-indigo-800">Skor TO terakhir</p>
              <p className="mt-1 text-2xl font-extrabold tabular-nums text-indigo-700">
                {fmt(lastScore)}
              </p>
            </div>
          </div>

          {target ? (
            <div className="mt-4 space-y-4">
              <GapRow
                label="SNBT"
                text={
                  lastScore === null
                    ? `Estimasi Aman ${target.campus}: ${target.snbt} — isi tryout untuk melihat gap`
                    : `Skor TO: ${lastScore} | Estimasi Aman ${target.campus}: ${target.snbt} — ${
                        snbtGap?.safe
                          ? "Sudah di zona aman 🎉"
                          : `Kurang ${fmt(snbtGap?.gap ?? 0)} poin`
                      }`
                }
                value={lastScore}
                max={target.snbt}
                safe={snbtGap?.safe ?? false}
              />
              <GapRow
                label="SNBP"
                text={
                  rapor === null
                    ? `Estimasi rapor aman: ${target.rapor} — isi nilai rapor untuk melihat gap`
                    : `Rapor: ${fmt(rapor, 1)} | Estimasi Aman: ${target.rapor} — ${
                        raporGap?.safe
                          ? "Sudah di zona aman 🎉"
                          : `Kurang ${fmt(raporGap?.gap ?? 0, 1)} poin`
                      }`
                }
                value={rapor}
                max={target.rapor}
                safe={raporGap?.safe ?? false}
              />
            </div>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">
              Pilih target kampus untuk melihat selisih skormu.
            </p>
          )}
        </Panel>

        <Panel
          title="🚨 Subtes terlemah"
          desc="Dihitung otomatis dari rata-rata seluruh riwayat tryout."
        >
          {weak.length === 0 ? (
            <EmptyState
              icon={<TrendingUp />}
              title="Belum ada data tryout"
              desc="Masukkan hasil tryout pertamamu supaya kami bisa menemukan subtes yang perlu dikejar."
              action={
                <Button asChild className="rounded-full">
                  <Link to="/snbt">
                    Input tryout <ArrowRight />
                  </Link>
                </Button>
              }
            />
          ) : (
            <div className="space-y-3">
              {weak.map((w) => (
                <div
                  key={w.id}
                  className="rounded-2xl border border-rose-100 bg-rose-50/35 p-3"
                >
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                    <p className="flex min-w-0 items-center gap-2 font-bold">
                      <SubtestBadge id={w.id} />
                      <span className="truncate">{SUBTESTS[w.id].name}</span>
                    </p>
                    <span className="shrink-0 text-lg font-extrabold tabular-nums text-rose-600">
                      {w.avg}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{SUBTESTS[w.id].tip}</p>
                </div>
              ))}
              {weak[0] ? (
                <div className="rounded-2xl border border-amber-300 bg-gradient-to-r from-amber-50 to-yellow-50 p-3.5">
                  <p className="text-sm leading-relaxed">
                    {target && weak[0].avg < target.snbt ? (
                      <>
                        Skor <strong>{SUBTESTS[weak[0].id].name}</strong> kamu masih di bawah
                        target.{" "}
                      </>
                    ) : (
                      <>
                        Terus asah <strong>{SUBTESTS[weak[0].id].name}</strong> kamu.{" "}
                      </>
                    )}
                    Latihan drill soal di{" "}
                    <a
                      href={SKULING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-primary underline"
                    >
                      Skuling
                    </a>{" "}
                    & hemat 10% pakai kode <SkulingCode />
                  </p>
                  <CopyCodeButton label="Salin" className="mt-2.5" />
                </div>
              ) : null}
            </div>
          )}
        </Panel>
      </div>

      <Panel
        title="📈 Progres skor tryout"
        desc={
          target
            ? `Garis oranye = estimasi aman ${target.campus} (${target.snbt}).`
            : "Rata-rata 7 subtes tiap tryout."
        }
        action={
          <Button asChild variant="ghost" size="sm" className="rounded-full">
            <Link to="/snbt">
              Detail <ArrowRight />
            </Link>
          </Button>
        }
      >
        {chartData.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">
            Grafik muncul setelah kamu mengisi tryout.
          </p>
        ) : (
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 14, right: 16, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="dashAreaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                  strokeOpacity={0.6}
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fontWeight: 600 }}
                  stroke="var(--muted-foreground)"
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 1000]}
                  tick={{ fontSize: 11 }}
                  stroke="var(--muted-foreground)"
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<DashboardTooltip />} />
                {target ? (
                  <ReferenceLine
                    y={target.snbt}
                    stroke="#F59E0B"
                    strokeWidth={2}
                    strokeDasharray="6 4"
                    label={{
                      value: `Target ${target.snbt}`,
                      position: "insideTopRight",
                      fill: "#B45309",
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  />
                ) : null}
                <Area
                  isAnimationActive={false}
                  type="monotone"
                  dataKey="skor"
                  name="Skor TO"
                  stroke="#4F46E5"
                  strokeWidth={3}
                  fill="url(#dashAreaFill)"
                  dot={{ r: 5, fill: "#6366F1", stroke: "#FFFFFF", strokeWidth: 2.5 }}
                  activeDot={{ r: 7, fill: "#4F46E5", stroke: "#FFFFFF", strokeWidth: 2.5 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </Panel>

      <ExamDatesDialog
        open={datesOpen}
        onOpenChange={setDatesOpen}
        exams={data.exams}
        onSave={(exams) => update((d) => ({ ...d, exams }))}
      />
      {target ? (
        <ShareDialog
          open={shareOpen}
          onOpenChange={setShareOpen}
          input={{
            campus: target.campus,
            major: target.major,
            rapor: fmt(rapor, 1),
            tryout: fmt(lastScore),
            examLabel: nextExam?.label ?? "ujian",
            days: nextExam ? nextExam.cd.days : null,
          }}
        />
      ) : null}
    </div>
  );
}

function GapRow({
  label,
  text,
  value,
  max,
  safe,
}: {
  label: string;
  text: string;
  value: number | null;
  max: number;
  safe: boolean;
}) {
  const pct = value === null || max <= 0 ? 0 : Math.min(100, Math.round((value / max) * 100));
  return (
    <div>
      <div className="mb-1.5 flex items-start gap-2">
        <span
          className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold text-white ${
            label === "SNBP" ? "bg-emerald-600" : "bg-indigo-600"
          }`}
        >
          {label}
        </span>
        <p className={`min-w-0 text-sm font-semibold ${safe ? "text-emerald-700" : "text-foreground"}`}>
          {text}
        </p>
      </div>
      <Progress value={pct} className="h-2.5" />
    </div>
  );
}

function ExamDatesDialog({
  open,
  onOpenChange,
  exams,
  onSave,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  exams: AppData["exams"];
  onSave: (e: AppData["exams"]) => void;
}) {
  const [draft, setDraft] = useState(exams);
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (o) setDraft(exams);
        onOpenChange(o);
      }}
    >
      <DialogContent className="max-w-sm rounded-2xl">
        <DialogHeader>
          <DialogTitle>Tanggal ujian</DialogTitle>
          <DialogDescription>Sesuaikan dengan jadwal resmi terbaru.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          {EXAM_KEYS.map((key) => (
            <div key={key} className="space-y-1.5">
              <Label htmlFor={`exam-${key}`}>{EXAM_LABELS[key]}</Label>
              <Input
                id={`exam-${key}`}
                type="date"
                value={draft[key]}
                onChange={(e) => setDraft((d) => ({ ...d, [key]: e.target.value }))}
              />
            </div>
          ))}
        </div>
        <DialogFooter>
          <Button
            className="rounded-full"
            onClick={() => {
              onSave(draft);
              onOpenChange(false);
              toast.success("Tanggal ujian disimpan");
            }}
          >
            Simpan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ShareDialog({
  open,
  onOpenChange,
  input,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  input: Parameters<typeof renderShareCard>[0];
}) {
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        onOpenChange(o);
        if (!o) setUrl(null);
      }}
    >
      <DialogContent
        className="max-w-sm rounded-2xl"
        onOpenAutoFocus={() => {
          setFailed(false);
          renderShareCard(input)
            .then(setUrl)
            .catch(() => setFailed(true));
        }}
      >
        <DialogHeader>
          <DialogTitle>Kartu progres IG Story</DialogTitle>
          <DialogDescription>Ukuran 1080×1920 (9:16), siap diunggah ke Story.</DialogDescription>
        </DialogHeader>
        <div className="mx-auto aspect-[9/16] w-52 overflow-hidden rounded-2xl bg-muted">
          {url ? (
            <img
              src={url}
              alt="Pratinjau kartu progres untuk IG Story"
              className="size-full object-cover"
            />
          ) : (
            <div className="flex size-full items-center justify-center p-4 text-center text-sm text-muted-foreground">
              {failed ? "Gagal membuat kartu. Coba lagi." : "Membuat kartu…"}
            </div>
          )}
        </div>
        <DialogFooter>
          {url ? (
            <Button asChild variant="cta" className="w-full rounded-full">
              <a href={url} download="sobat-ptn-progres.png">
                <Download /> Download gambar
              </a>
            </Button>
          ) : (
            <Button variant="cta" className="w-full rounded-full" disabled>
              <Download /> Download gambar
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
