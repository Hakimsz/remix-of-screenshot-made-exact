import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { NotebookPen, Plus, Star, Trash2 } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { EmptyState, PageHeader, Panel } from "@/components/page-bits";
import { ScoreInput } from "@/components/score-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { overallRaporAverage, semesterAverages, subjectAverage } from "@/lib/calc";
import { fmt } from "@/lib/format";
import { newId, useStore } from "@/lib/store";
import { SEMESTERS } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/snbp")({
  head: () => ({
    meta: [
      { title: "SNBP Tracker Nilai Rapor — Sobat PTN" },
      {
        name: "description",
        content:
          "Catat nilai rapor semester 1–5, lihat rata-rata per semester dan kumulatif, serta grafik tren nilai untuk SNBP.",
      },
      { property: "og:title", content: "SNBP Tracker Nilai Rapor — Sobat PTN" },
      {
        property: "og:description",
        content: "Hitung rata-rata rapor semester 1–5 dan pantau trennya untuk SNBP.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SnbpPage,
});

function SnbpPage() {
  const { data, update } = useStore();
  const [newName, setNewName] = useState("");
  const [semester, setSemester] = useState(0);

  const semAvg = semesterAverages(data.subjects);
  const overall = overallRaporAverage(data.subjects);
  const pendukungAvg = overallRaporAverage(data.subjects.filter((s) => s.pendukung));
  const target = data.targets.find((t) => t.id === data.primaryTargetId) ?? data.targets[0] ?? null;

  const chartData = useMemo(
    () => SEMESTERS.map((s, i) => ({ name: `Sem ${s}`, rata: semAvg[i] ?? null })),
    [semAvg],
  );
  const filled = semAvg.filter((v): v is number => v !== null);
  const trend = filled.length >= 2 ? (filled.at(-1) ?? 0) - (filled[0] ?? 0) : null;

  function setScore(id: string, idx: number, v: number | null) {
    update((d) => ({
      ...d,
      subjects: d.subjects.map((s) =>
        s.id === id ? { ...s, scores: s.scores.map((x, i) => (i === idx ? v : x)) } : s,
      ),
    }));
  }

  function addSubject() {
    const name = newName.trim();
    if (!name) return;
    update((d) => ({
      ...d,
      subjects: [
        ...d.subjects,
        { id: newId(), name, pendukung: false, scores: [null, null, null, null, null] },
      ],
    }));
    setNewName("");
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="SNBP Tracker"
        desc="Nilai rapor semester 1–5. Semua rata-rata dihitung otomatis."
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Rata-rata kumulatif" value={fmt(overall, 1)} accent />
        <Stat label="Mapel pendukung" value={fmt(pendukungAvg, 1)} />
        <Stat label="Target rapor" value={target ? String(target.rapor) : "—"} />
        <Stat
          label="Tren Sem 1 → terakhir"
          value={trend === null ? "—" : `${trend > 0 ? "+" : ""}${fmt(trend, 1)}`}
          tone={trend === null ? undefined : trend >= 0 ? "up" : "down"}
        />
      </div>

      <Panel title="Tren nilai rapor" desc="Rata-rata semua mapel per semester.">
        {filled.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">
            Isi nilai dulu untuk melihat grafik.
          </p>
        ) : (
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
                <YAxis
                  domain={[60, 100]}
                  tick={{ fontSize: 11 }}
                  stroke="var(--muted-foreground)"
                />
                <Tooltip contentStyle={{ borderRadius: 12, borderColor: "var(--border)" }} />
                {target ? (
                  <ReferenceLine
                    y={target.rapor}
                    stroke="var(--cta)"
                    strokeWidth={2}
                    strokeDasharray="6 4"
                  />
                ) : null}
                <Line
                  isAnimationActive={false}
                  type="monotone"
                  dataKey="rata"
                  name="Rata-rata"
                  stroke="var(--primary)"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                  connectNulls
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </Panel>

      <Panel title="Nilai per mata pelajaran" desc="Tandai bintang untuk mapel pendukung jurusan.">
        <form
          className="mb-4 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            addSubject();
          }}
        >
          <Input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            maxLength={40}
            placeholder="Nama mapel, mis. Fisika"
            aria-label="Nama mata pelajaran baru"
            className="min-w-0 flex-1 rounded-full"
          />
          <Button type="submit" className="shrink-0 rounded-full" disabled={newName.trim() === ""}>
            <Plus /> Tambah mapel
          </Button>
        </form>

        {data.subjects.length === 0 ? (
          <EmptyState
            icon={<NotebookPen />}
            title="Belum ada mata pelajaran"
            desc="Tambahkan mapel pertamamu, lalu isi nilainya per semester."
          />
        ) : (
          <>
            {/* Desktop: tabel penuh */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-muted-foreground">
                    <th className="pb-2 font-semibold">Mata pelajaran</th>
                    {SEMESTERS.map((s) => (
                      <th key={s} className="w-20 pb-2 text-center font-semibold">
                        Sem {s}
                      </th>
                    ))}
                    <th className="w-20 pb-2 text-center font-semibold">Rata-rata</th>
                    <th className="w-10 pb-2" />
                  </tr>
                </thead>
                <tbody>
                  {data.subjects.map((s) => (
                    <tr key={s.id} className="border-t border-border">
                      <td className="py-2 pr-2">
                        <SubjectName
                          name={s.name}
                          pendukung={s.pendukung}
                          onToggle={() =>
                            update((d) => ({
                              ...d,
                              subjects: d.subjects.map((x) =>
                                x.id === s.id ? { ...x, pendukung: !x.pendukung } : x,
                              ),
                            }))
                          }
                        />
                      </td>
                      {SEMESTERS.map((sem, i) => (
                        <td key={sem} className="px-1 py-2">
                          <ScoreInput
                            value={s.scores[i] ?? null}
                            onChange={(v) => setScore(s.id, i, v)}
                            aria-label={`${s.name} semester ${sem}`}
                            className="h-9"
                          />
                        </td>
                      ))}
                      <td className="py-2 text-center font-bold tabular-nums">
                        {fmt(subjectAverage(s), 1)}
                      </td>
                      <td className="py-2 text-right">
                        <DeleteSubject
                          name={s.name}
                          onDelete={() =>
                            update((d) => ({
                              ...d,
                              subjects: d.subjects.filter((x) => x.id !== s.id),
                            }))
                          }
                        />
                      </td>
                    </tr>
                  ))}
                  <tr className="border-t-2 border-primary/30 bg-accent/60">
                    <td className="rounded-l-xl py-2.5 pl-3 font-bold">Rata-rata semester</td>
                    {SEMESTERS.map((sem, i) => (
                      <td
                        key={sem}
                        className="py-2.5 text-center font-bold tabular-nums text-primary"
                      >
                        {fmt(semAvg[i] ?? null, 1)}
                      </td>
                    ))}
                    <td className="py-2.5 text-center font-extrabold tabular-nums text-primary">
                      {fmt(overall, 1)}
                    </td>
                    <td className="rounded-r-xl" />
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Mobile: satu semester per layar */}
            <div className="md:hidden">
              <div
                className="mb-3 grid grid-cols-5 gap-1 rounded-full border border-border bg-muted p-1"
                role="group"
                aria-label="Pilih semester"
              >
                {SEMESTERS.map((s, i) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={semester === i}
                    onClick={() => setSemester(i)}
                    className={cn(
                      "rounded-full py-1.5 text-xs font-bold",
                      semester === i
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground",
                    )}
                  >
                    Sem {s}
                  </button>
                ))}
              </div>
              <ul className="divide-y divide-border">
                {data.subjects.map((s) => (
                  <li
                    key={s.id}
                    className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 py-2"
                  >
                    <SubjectName
                      name={s.name}
                      pendukung={s.pendukung}
                      onToggle={() =>
                        update((d) => ({
                          ...d,
                          subjects: d.subjects.map((x) =>
                            x.id === s.id ? { ...x, pendukung: !x.pendukung } : x,
                          ),
                        }))
                      }
                    />
                    <ScoreInput
                      key={`${s.id}-${semester}`}
                      value={s.scores[semester] ?? null}
                      onChange={(v) => setScore(s.id, semester, v)}
                      aria-label={`${s.name} semester ${semester + 1} (mobile)`}
                      className="h-10 w-20 shrink-0"
                    />
                    <DeleteSubject
                      name={s.name}
                      onDelete={() =>
                        update((d) => ({ ...d, subjects: d.subjects.filter((x) => x.id !== s.id) }))
                      }
                    />
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center justify-between rounded-2xl bg-accent px-4 py-3">
                <span className="text-sm font-bold">Rata-rata Sem {semester + 1}</span>
                <span className="text-xl font-extrabold tabular-nums text-primary">
                  {fmt(semAvg[semester] ?? null, 1)}
                </span>
              </div>
            </div>
          </>
        )}
      </Panel>
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
  tone,
}: {
  label: string;
  value: string;
  accent?: boolean;
  tone?: "up" | "down" | undefined;
}) {
  return (
    <div className={cn("card-surface p-4", accent && "bg-primary text-primary-foreground")}>
      <p
        className={cn(
          "text-xs font-semibold",
          accent ? "text-primary-foreground/80" : "text-muted-foreground",
        )}
      >
        {label}
      </p>
      <p
        className={cn(
          "mt-1 text-2xl font-extrabold tabular-nums sm:text-3xl",
          tone === "up" && "text-success",
          tone === "down" && "text-destructive",
        )}
      >
        {value}
      </p>
    </div>
  );
}

function SubjectName({
  name,
  pendukung,
  onToggle,
}: {
  name: string;
  pendukung: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex min-w-0 items-center gap-1.5">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={pendukung}
        aria-label={`${name}: mapel pendukung jurusan`}
        title="Mapel pendukung jurusan"
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full transition-colors",
          pendukung ? "bg-cta text-cta-foreground" : "text-muted-foreground hover:bg-accent",
        )}
      >
        <Star className={cn("size-4", pendukung && "fill-current")} />
      </button>
      <div className="min-w-0">
        <p className="truncate font-semibold">{name}</p>
        {pendukung ? (
          <p className="text-[11px] font-semibold text-primary">Pendukung jurusan</p>
        ) : null}
      </div>
    </div>
  );
}

function DeleteSubject({ name, onDelete }: { name: string; onDelete: () => void }) {
  return (
    <Button
      size="icon-sm"
      variant="ghost"
      className="shrink-0 rounded-full text-destructive"
      aria-label={`Hapus mapel ${name}`}
      onClick={onDelete}
    >
      <Trash2 />
    </Button>
  );
}
