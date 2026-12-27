import type { ReactNode } from "react";

import { Mascot } from "@/components/mascot";
import { cn } from "@/lib/utils";

export type Tone = "blue" | "sky" | "emerald" | "violet" | "amber";

const TONE_CLASS: Record<Tone, string> = {
  blue: "tone-blue",
  sky: "tone-sky",
  emerald: "tone-emerald",
  violet: "tone-violet",
  amber: "tone-amber",
};

/** Header halaman ringkas dengan latar lembut sesuai warna kategori. */
export function PageHeader({
  title,
  desc,
  action,
  tone = "blue",
}: {
  title: string;
  desc?: string;
  action?: ReactNode;
  tone?: Tone;
}) {
  return (
    <div
      className={cn(
        TONE_CLASS[tone],
        "tone-soft relative mb-5 overflow-hidden rounded-2xl border p-4 sm:p-5",
      )}
    >
      <span aria-hidden className="tone-bar absolute inset-x-0 top-0 h-1" />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">{title}</h1>
          {desc ? <p className="mt-1 text-sm text-muted-foreground">{desc}</p> : null}
        </div>
        {action ? <div className="flex shrink-0 flex-wrap gap-2">{action}</div> : null}
      </div>
    </div>
  );
}

/** Banner pembuka halaman bergaya portal: judul besar, sorotan warna, dan logo toga. */
export function PageHero({
  tone = "blue",
  eyebrow,
  title,
  highlight,
  desc,
  actions,
  children,
}: {
  tone?: Tone;
  eyebrow?: string;
  title: string;
  /** Bagian judul yang disorot warna aksen, ditampilkan setelah `title`. */
  highlight?: string;
  desc?: string;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section
      className={cn(
        TONE_CLASS[tone],
        "hero-surface relative overflow-hidden rounded-3xl p-5 shadow-card sm:p-8",
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-card/15"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 right-28 size-56 rounded-full bg-card/10"
      />
      <div className="relative grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0">
          {eyebrow ? (
            <p className="mb-3 inline-flex rounded-full bg-card/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">
            {title}
            {highlight ? <span className="hero-accent"> {highlight}</span> : null}
          </h1>
          {desc ? (
            <p className="mt-2 max-w-xl text-sm leading-relaxed opacity-90 sm:text-base">{desc}</p>
          ) : null}
          {actions ? <div className="mt-5 flex flex-wrap gap-2">{actions}</div> : null}
          {children ? <div className="mt-5">{children}</div> : null}
        </div>
        <Mascot decorative className="hidden size-28 rotate-6 md:inline-flex lg:size-32" />
      </div>
    </section>
  );
}

/** Kotak angka ringkas (label kecil di atas, angka besar di bawah). */
export function StatTile({
  label,
  value,
  hint,
  className,
  testId,
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  className?: string;
  testId?: string;
}) {
  return (
    <div className={cn("card-surface min-w-0 p-4", className)}>
      <p className="text-xs font-semibold text-muted-foreground">{label}</p>
      <p
        className="mt-1 text-2xl font-extrabold tabular-nums text-foreground sm:text-3xl"
        data-testid={testId}
      >
        {value}
      </p>
      {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

/** Baris tombol pil untuk filter atau sub-navigasi; bisa digeser di layar kecil. */
export function PillTabs<T extends string>({
  items,
  value,
  onChange,
  label,
  className,
}: {
  items: readonly { value: T; label: string; emoji?: string }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:rounded-2xl sm:border sm:border-border sm:bg-card sm:p-1.5 sm:shadow-xs",
        className,
      )}
    >
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item.value)}
            className={cn(
              "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-ring",
              active
                ? "border-primary bg-primary text-primary-foreground shadow-xs"
                : "border-border bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground sm:border-transparent",
            )}
          >
            {item.emoji ? <span aria-hidden>{item.emoji}</span> : null}
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

const STATUS_PILL = {
  good: "bg-success/15 text-success-ink",
  warn: "bg-warning/25 text-warning-ink",
  bad: "bg-destructive/12 text-danger-ink",
  info: "bg-accent text-accent-foreground",
  muted: "bg-muted text-muted-foreground",
} as const;
export type StatusKind = keyof typeof STATUS_PILL;

export function StatusPill({
  kind,
  children,
  className,
  testId,
}: {
  kind: StatusKind;
  children: ReactNode;
  className?: string;
  testId?: string;
}) {
  return (
    <span
      data-testid={testId}
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-extrabold",
        STATUS_PILL[kind],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Catatan penjelas berlatar lembut. */
export function InfoNote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex gap-3 rounded-2xl border border-highlight/30 bg-highlight/10 p-4 text-sm leading-relaxed text-foreground",
        className,
      )}
    >
      <span aria-hidden className="shrink-0">
        ℹ️
      </span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** Emoji berwarna di dalam kotak pastel membulat. */
export function EmojiTile({ emoji, className }: { emoji: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "tone-tile flex size-10 shrink-0 items-center justify-center rounded-xl text-xl",
        className,
      )}
    >
      {emoji}
    </span>
  );
}

export function Panel({
  title,
  desc,
  action,
  children,
  className,
}: {
  title?: string;
  desc?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("card-surface p-4 sm:p-5", className)}>
      {title ? (
        <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <div className="min-w-0">
            <h2 className="text-base font-bold text-foreground sm:text-lg">{title}</h2>
            {desc ? <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">{desc}</p> : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function EmptyState({
  icon,
  title,
  desc,
  action,
}: {
  icon: ReactNode;
  title: string;
  desc: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-border bg-muted/50 px-4 py-8 text-center">
      <div className="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary [&_svg]:size-6">
        {icon}
      </div>
      <p className="mt-3 font-bold text-foreground">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{desc}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function SubtestBadge({ id, className }: { id: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold tracking-wide text-accent-foreground",
        className,
      )}
    >
      {id}
    </span>
  );
}
