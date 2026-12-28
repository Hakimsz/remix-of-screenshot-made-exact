import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { StatusPill, type StatusKind } from "@/components/page-bits";
import type { Selectivity } from "@/lib/calc";
import { SUBTEST_IDS, SUBTESTS, type SubtestId } from "@/lib/types";
import { cn } from "@/lib/utils";

export const SELECTIVITY_META: Record<
  Selectivity,
  { label: string; kind: StatusKind; desc: string }
> = {
  "sangat-ketat": {
    label: "Sangat ketat",
    kind: "bad",
    desc: "Persaingan sangat tinggi",
  },
  ketat: {
    label: "Ketat",
    kind: "warn",
    desc: "Persaingan tinggi",
  },
  sedang: {
    label: "Sedang",
    kind: "info",
    desc: "Persaingan menengah",
  },
  longgar: {
    label: "Longgar",
    kind: "good",
    desc: "Persaingan relatif terjangkau",
  },
};

export function SelectivityBadge({ level }: { level: Selectivity }) {
  const meta = SELECTIVITY_META[level];
  return <StatusPill kind={meta.kind}>{meta.label}</StatusPill>;
}

/** Visual bar perbandingan posisi nilai kamu terhadap nilai target. */
export function TargetVsYouTrack({
  label,
  min,
  max,
  current,
  target,
  unit = "",
}: {
  label: string;
  min: number;
  max: number;
  current: number;
  target: number;
  unit?: string;
}) {
  const span = Math.max(1, max - min);
  const clampPct = (v: number) => Math.min(96, Math.max(4, ((v - min) / span) * 100));
  const targetPct = clampPct(target);
  const currentPct = clampPct(current);
  const ahead = current >= target;

  return (
    <div className="space-y-2 rounded-2xl border border-border/80 bg-muted/20 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
        <span className="text-muted-foreground">{label}</span>
        <StatusPill kind={ahead ? "good" : "warn"}>
          {ahead ? "Di atas / tepat target" : "Masih di bawah target"}
        </StatusPill>
      </div>
      <div className="relative pb-2 pt-7">
        <div
          className="h-3.5 w-full rounded-full"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.86 0.14 25) 0%, oklch(0.88 0.15 80) 48%, oklch(0.82 0.15 155) 100%)",
          }}
        />
        {/* Penanda target */}
        <div
          className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
          style={{ left: `${targetPct}%` }}
        >
          <span className="whitespace-nowrap rounded-md bg-foreground px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-background shadow-xs">
            Target {target}
            {unit}
          </span>
          <span className="mt-0.5 h-6 w-0.5 bg-foreground" aria-hidden />
        </div>
        {/* Penanda skor kamu */}
        <div
          className="absolute top-[25px] flex -translate-x-1/2 flex-col items-center"
          style={{ left: `${currentPct}%` }}
        >
          <span
            className={cn(
              "size-5 rounded-full border-2 border-card shadow-sm",
              ahead ? "bg-success-ink" : "bg-primary",
            )}
            aria-hidden
          />
          <span className="mt-1 whitespace-nowrap text-[11px] font-extrabold tabular-nums text-foreground">
            Kamu {current}
            {unit}
          </span>
        </div>
      </div>
      <div className="flex justify-between pt-4 text-[10px] font-bold text-muted-foreground">
        <span>
          {min}
          {unit}
        </span>
        <span>
          {max}
          {unit}
        </span>
      </div>
    </div>
  );
}

/** Radar profil 7 subtes dibandingkan target atau acuan rata-rata. */
export function SubtestRadarChart({
  scores,
  target,
  targetLabel = "Target",
}: {
  scores: Record<SubtestId, number>;
  target?: number;
  targetLabel?: string;
}) {
  const data = SUBTEST_IDS.map((id) => ({
    subtest: id,
    fullName: SUBTESTS[id].name,
    kamu: scores[id],
    ...(target !== undefined ? { target } : {}),
  }));

  return (
    <div className="h-64 w-full sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="72%">
          <PolarGrid stroke="var(--border)" />
          <PolarAngleAxis
            dataKey="subtest"
            tick={{ fontSize: 12, fontWeight: 700, fill: "var(--foreground)" }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 1000]}
            tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
          />
          {target !== undefined ? (
            <Radar
              name={targetLabel}
              dataKey="target"
              stroke="#F59E0B"
              fill="#F59E0B"
              fillOpacity={0.12}
              strokeDasharray="4 4"
              strokeWidth={2}
              isAnimationActive={false}
            />
          ) : null}
          <Radar
            name="Skormu"
            dataKey="kamu"
            stroke="#2563EB"
            fill="#3B82F6"
            fillOpacity={0.28}
            strokeWidth={2.5}
            isAnimationActive={false}
          />
          <Tooltip
            formatter={(val: number, name: string) => [`${val} / 1000`, name]}
            contentStyle={{ borderRadius: 12, borderColor: "var(--border)" }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
