import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Trash2, TrendingUp } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";

import { EmptyState, PageHeader, Panel, SubtestBadge } from "@/components/page-bits";
import { ScoreInput } from "@/components/score-input";
import { SkulingCode, SkulingCTA } from "@/components/skuling";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { sortTryouts, subtestAverages, tryoutAverage } from "@/lib/calc";
import { formatDate, todayISO } from "@/lib/format";
import { newId, useStore } from "@/lib/store";
import { SUBTEST_IDS, SUBTESTS, type SubtestId, type Tryout } from "@/lib/types";

export const Route = createFileRoute("/snbt")({
  head: () => ({
    meta: [
      { title: "SNBT Tracker Riwayat Tryout — Sobat PTN" },
      {
        name: "description",
        content:
          "Catat skor tryout 7 subtes SNBT, pantau grafik progres dari waktu ke waktu, dan lihat kekuatan tiap subtes.",
      },
      { property: "og:title", content: "SNBT Tracker Riwayat Tryout — Sobat PTN" },
      {
        property: "og:description",
        content: "Riwayat tryout, grafik progres skor, dan radar kekuatan 7 subtes SNBT.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SnbtPage,
});

function SnbtPage() {
  const { data, update } = useStore();
  const sorted = useMemo(() => sortTryouts(data.tryouts), [data.tryouts]);
  const avgs = subtestAverages(data.tryouts);
  const target = data.targets.find((t) => t.id === data.primaryTargetId) ?? data.targets[0] ?? null;

  const lineData = sorted.map((t) => ({ name: t.name, skor: tryoutAverage(t) }));
  const radarData = avgs ? SUBTEST_IDS.map((id) => ({ subtes: id, skor: avgs[id] })) : [];
  const best = sorted.length ? Math.max(...sorted.map(tryoutAverage)) : null;
  const overall = sorted.length
    ? Math.round(sorted.map(tryoutAverage).reduce((a, b) => a + b, 0) / sorted.length)
    : null;

  return (
    <div className="space-y-5">
      <PageHeader
        title="SNBT Tracker"
        desc="Riwayat tryout untuk 7 subtes resmi SNBT (skala 0–1000)."
        action={
          <TryoutDialog
            onAdd={(t) => {
              update((d) => ({ ...d, tryouts: [...d.tryouts, t] }));
              toast.success(`${t.name} tersimpan — skor rata-rata ${tryoutAverage(t)}`);
            }}
          />
        }
      />

      <SkulingCTA>
        Belum ikut Tryout minggu ini? Uji kemampuanmu di <strong>Skuling</strong> — pakai kode{" "}
        <SkulingCode /> untuk diskon 10%.
      </SkulingCTA>

      {sorted.length === 0 ? (
        <Panel>
          <EmptyState
            icon={<TrendingUp />}
            title="Belum ada riwayat tryout"
            desc="Klik Input Tryout untuk memasukkan skor 7 subtes. Grafik progres dan radar kekuatan akan langsung muncul."
          />
        </Panel>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-3">
            <MiniStat label="Jumlah TO" value={String(sorted.length)} />
            <MiniStat label="Rata-rata" value={String(overall ?? "—")} />
            <MiniStat label="Skor terbaik" value={String(best ?? "—")} />
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <Panel
              title="Progres skor TO"
              desc={
                target
                  ? `Garis kuning = estimasi aman ${target.snbt}.`
                  : "Skor rata-rata tiap tryout."
              }
            >
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={lineData} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 11 }}
                      stroke="var(--muted-foreground)"
                    />
                    <YAxis
                      domain={[0, 1000]}
                      tick={{ fontSize: 11 }}
                      stroke="var(--muted-foreground)"
                    />
                    <Tooltip contentStyle={{ borderRadius: 12, borderColor: "var(--border)" }} />
                    {target ? (
                      <ReferenceLine
                        y={target.snbt}
                        stroke="var(--cta)"
                        strokeWidth={2}
                        strokeDasharray="6 4"
                      />
                    ) : null}
                    <Line
                      isAnimationActive={false}
                      type="monotone"
                      dataKey="skor"
                      name="Skor TO"
                      stroke="var(--primary)"
                      strokeWidth={3}
                      dot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Panel>

            <Panel title="Kekuatan per subtes" desc="Rata-rata tiap subtes dari seluruh tryout.">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData} outerRadius="72%">
                    <PolarGrid stroke="var(--border)" />
                    <PolarAngleAxis
                      dataKey="subtes"
                      tick={{ fontSize: 12, fontWeight: 700, fill: "var(--foreground)" }}
                    />
                    <PolarRadiusAxis domain={[0, 1000]} tick={false} axisLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 12, borderColor: "var(--border)" }} />
                    <Radar
                      isAnimationActive={false}
                      dataKey="skor"
                      name="Rata-rata"
                      stroke="var(--primary)"
                      fill="var(--highlight)"
                      fillOpacity={0.45}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </Panel>
          </div>

          <Panel title="Riwayat tryout" desc="Terbaru di atas.">
            <ul className="space-y-3">
              {[...sorted].reverse().map((t) => (
                <li key={t.id} className="rounded-2xl border border-border p-3">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-bold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(t.date)}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="rounded-full bg-primary px-3 py-1 text-sm font-extrabold tabular-nums text-primary-foreground">
                        {tryoutAverage(t)}
                      </span>
                      <Button
                        size="icon-sm"
                        variant="ghost"
                        className="rounded-full text-destructive"
                        aria-label={`Hapus ${t.name}`}
                        onClick={() =>
                          update((d) => ({ ...d, tryouts: d.tryouts.filter((x) => x.id !== t.id) }))
                        }
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-7">
                    {SUBTEST_IDS.map((id) => (
                      <div key={id} className="rounded-xl bg-muted px-2 py-1.5 text-center">
                        <p className="text-[11px] font-bold text-muted-foreground">{id}</p>
                        <p className="text-sm font-bold tabular-nums">{t.scores[id]}</p>
                      </div>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </>
      )}
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="card-surface p-3 sm:p-4">
      <p className="text-xs font-semibold text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-extrabold tabular-nums sm:text-3xl">{value}</p>
    </div>
  );
}

type Draft = Record<SubtestId, number | null>;
const emptyDraft = (): Draft => ({
  PU: null,
  PPU: null,
  PBM: null,
  PK: null,
  LBI: null,
  LBE: null,
  PM: null,
});

function TryoutDialog({ onAdd }: { onAdd: (t: Tryout) => void }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [scores, setScores] = useState<Draft>(emptyDraft);
  const complete = SUBTEST_IDS.every((id) => scores[id] !== null);
  const valid = name.trim() !== "" && date !== "" && complete;

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (o) {
          setName("");
          setDate(todayISO());
          setScores(emptyDraft());
        }
      }}
    >
      <DialogTrigger asChild>
        <Button variant="cta" className="rounded-full">
          <Plus /> Input Tryout
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] max-w-md overflow-y-auto rounded-2xl">
        <DialogHeader>
          <DialogTitle>Input hasil tryout</DialogTitle>
          <DialogDescription>
            Isi skor tiap subtes (0–1000). Rata-rata dihitung otomatis.
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!valid) return;
            onAdd({
              id: newId(),
              name: name.trim(),
              date,
              scores: {
                PU: scores.PU ?? 0,
                PPU: scores.PPU ?? 0,
                PBM: scores.PBM ?? 0,
                PK: scores.PK ?? 0,
                LBI: scores.LBI ?? 0,
                LBE: scores.LBE ?? 0,
                PM: scores.PM ?? 0,
              },
            });
            setOpen(false);
          }}
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="to-name">Nama tryout</Label>
              <Input
                id="to-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={40}
                placeholder="mis. TO Skuling #3"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="to-date">Tanggal</Label>
              <Input
                id="to-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            {SUBTEST_IDS.map((id) => (
              <div key={id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <Label htmlFor={`to-${id}`} className="flex min-w-0 items-center gap-2">
                  <SubtestBadge id={id} />
                  <span className="truncate">{SUBTESTS[id].name}</span>
                </Label>
                <ScoreInput
                  id={`to-${id}`}
                  value={scores[id]}
                  onChange={(v) =>
                    setScores((s) => ({ ...s, [id]: v === null ? null : Math.round(v) }))
                  }
                  max={1000}
                  className="h-9 w-24 shrink-0"
                />
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button type="submit" className="w-full rounded-full" disabled={!valid}>
              Simpan tryout
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
