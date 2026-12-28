import { createFileRoute } from "@tanstack/react-router";
import { CalendarPlus, ExternalLink } from "lucide-react";

import { InfoNote, PageHero, PillTabs, StatusPill, type StatusKind } from "@/components/page-bits";
import { Button } from "@/components/ui/button";
import { daysUntil, eventStatus, type EventStatus } from "@/lib/calc";
import { formatDateRange, googleCalendarUrl, monthChip, todayISO } from "@/lib/format";
import { JALUR, SELEKSI_EVENTS, SNPMB_SOURCE_URL, type Jalur } from "@/lib/info-data";
import { cn } from "@/lib/utils";

function isJalur(value: unknown): value is Jalur {
  return typeof value === "string" && (JALUR as readonly string[]).includes(value);
}

export const Route = createFileRoute("/jadwal-seleksi")({
  validateSearch: (search: Record<string, unknown>): { jalur?: Jalur } => {
    const jalur = search["jalur"];
    return isJalur(jalur) ? { jalur } : {};
  },
  head: () => ({
    meta: [
      { title: "Jadwal Seleksi PTN 2027 — SNBP, SNBT, TKA & Mandiri | Sobat PTN" },
      {
        name: "description",
        content:
          "Timeline tanggal penting SNBP, UTBK-SNBT, TKA, dan Jalur Mandiri PTN 2027 lengkap dengan status tiap agenda.",
      },
      { property: "og:title", content: "Jadwal Seleksi PTN 2027 — Sobat PTN" },
      {
        property: "og:description",
        content: "Tanggal penting SNBP, SNBT, TKA, dan Seleksi Mandiri dalam satu timeline.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JadwalSeleksiPage,
});

const STATUS: Record<EventStatus, { label: string; kind: StatusKind }> = {
  berlangsung: { label: "Berlangsung", kind: "good" },
  segera: { label: "Segera", kind: "warn" },
  selesai: { label: "Selesai", kind: "muted" },
};

const JALUR_EMOJI: Record<Jalur, string> = { SNBP: "🧮", SNBT: "📝", TKA: "📐", Mandiri: "🏛️" };
const jalurLabel = (j: Jalur) => (j === "Mandiri" ? "Jalur Mandiri" : j);

type Row = (typeof SELEKSI_EVENTS)[number] & { status: EventStatus };

function TimelineItem({ event, today, next }: { event: Row; today: string; next: boolean }) {
  const st = STATUS[event.status];
  const chip = monthChip(event.start);
  const days = daysUntil(event.start, today);
  const done = event.status === "selesai";
  return (
    <li className="relative grid grid-cols-[3.25rem_minmax(0,1fr)] gap-3 sm:grid-cols-[3.75rem_minmax(0,1fr)] sm:gap-4">
      <div
        className={cn(
          "relative z-10 flex h-14 flex-col items-center justify-center rounded-2xl text-center shadow-xs",
          done
            ? "bg-muted text-muted-foreground"
            : event.status === "berlangsung"
              ? "bg-emerald-600 text-white"
              : "bg-primary text-primary-foreground",
        )}
      >
        <span className="text-sm font-extrabold leading-none">{chip.month}</span>
        <span className="mt-1 text-[10px] font-bold leading-none opacity-80">{chip.year}</span>
      </div>
      <article
        className={cn(
          "card-surface min-w-0 p-4",
          next && "border-2 border-primary",
          event.status === "berlangsung" && "border-2 border-emerald-400 bg-emerald-50/30",
          done && "opacity-75",
        )}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {next ? (
            <span className="rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-primary-foreground">
              Berikutnya
            </span>
          ) : null}
          <StatusPill kind="info">
            {JALUR_EMOJI[event.jalur]} {jalurLabel(event.jalur)}
          </StatusPill>
          <StatusPill kind={st.kind}>{st.label}</StatusPill>
          <StatusPill kind={event.official ? "good" : "warn"}>
            {event.official ? "Resmi" : "Perkiraan"}
          </StatusPill>
          {event.status === "segera" ? (
            <span className="ml-auto text-xs font-bold tabular-nums text-amber-700">
              {days === 0 ? "Hari ini" : `${days} hari lagi`}
            </span>
          ) : event.status === "berlangsung" ? (
            <span className="ml-auto text-xs font-bold text-emerald-700">Sedang berlangsung</span>
          ) : null}
        </div>
        <h3 className="mt-2 text-base font-bold text-foreground">{event.title}</h3>
        <p className="mt-0.5 text-sm font-semibold text-primary">
          {formatDateRange(event.start, event.end)}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{event.note}</p>
        {done ? null : (
          <a
            href={googleCalendarUrl(event.title, event.start, event.end, event.note)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-bold text-primary transition-colors hover:bg-accent"
          >
            <CalendarPlus className="size-3.5" /> Simpan ke Google Kalender
          </a>
        )}
      </article>
    </li>
  );
}

function Timeline({ rows, today, nextId }: { rows: Row[]; today: string; nextId: string | null }) {
  return (
    <ol className="relative space-y-3">
      <span
        aria-hidden
        className="absolute bottom-4 left-[1.6rem] top-4 border-l-2 border-dashed border-border sm:left-[1.85rem]"
      />
      {rows.map((e) => (
        <TimelineItem key={e.id} event={e} today={today} next={e.id === nextId} />
      ))}
    </ol>
  );
}

function JadwalSeleksiPage() {
  const { jalur } = Route.useSearch();
  const navigate = Route.useNavigate();
  const today = todayISO();

  const all: Row[] = SELEKSI_EVENTS.map((e) => ({
    ...e,
    status: eventStatus(e.start, e.end, today),
  })).sort((a, b) => a.start.localeCompare(b.start) || a.end.localeCompare(b.end));
  const events = all.filter((e) => !jalur || e.jalur === jalur);
  const active = events.filter((e) => e.status !== "selesai");
  const finished = events.filter((e) => e.status === "selesai");
  const upcoming = all.filter((e) => e.status !== "selesai").slice(0, 3);
  const nearest = upcoming[0] ?? null;
  const nextId = events.find((e) => e.status === "segera")?.id ?? null;
  const count = (s: EventStatus) => events.filter((e) => e.status === s).length;

  const filters = [
    { value: "Semua" as const, label: "Semua", emoji: "🗓️" },
    ...JALUR.map((j) => ({ value: j, label: jalurLabel(j), emoji: JALUR_EMOJI[j] })),
  ];

  return (
    <div className="space-y-5">
      <PageHero
        tone="blue"
        eyebrow="SNBP · SNBT · TKA · Mandiri"
        title="Jadwal Seleksi"
        highlight="PTN 2027"
        desc="Semua tanggal penting dalam satu halaman. Tandai agendamu supaya tidak ada yang terlewat."
        actions={
          <>
            <Button asChild variant="cta" className="rounded-full">
              <a href="#timeline">Lihat semua jadwal ↓</a>
            </Button>
            <Button asChild variant="secondary" className="rounded-full">
              <a href={SNPMB_SOURCE_URL} target="_blank" rel="noopener noreferrer">
                Jadwal resmi SNPMB <ExternalLink />
              </a>
            </Button>
          </>
        }
      />

      {nearest ? (
        <section aria-label="Agenda terdekat" className="space-y-3">
          {/* Kartu Highlight Agenda Terdekat */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E3A8A] via-[#2563EB] to-[#1D4ED8] p-5 text-white shadow-card sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-amber-300 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-950">
                    Agenda Terdekat
                  </span>
                  <StatusPill kind={STATUS[nearest.status].kind}>
                    {STATUS[nearest.status].label}
                  </StatusPill>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-bold text-white">
                    {JALUR_EMOJI[nearest.jalur]} {jalurLabel(nearest.jalur)}
                  </span>
                </div>
                <h2 className="text-lg font-extrabold leading-snug sm:text-xl">{nearest.title}</h2>
                <p className="text-sm font-semibold text-sky-100">
                  {formatDateRange(nearest.start, nearest.end)}
                </p>
                <p className="text-xs leading-relaxed text-sky-100/90 sm:text-sm">
                  {nearest.note}
                </p>
              </div>
              <div className="flex shrink-0 flex-row items-center justify-between gap-3 rounded-2xl bg-white/12 px-5 py-3.5 backdrop-blur-xs sm:flex-col sm:text-center">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-sky-100">
                    {nearest.status === "berlangsung" ? "Sisa Waktu" : "Hitung Mundur"}
                  </p>
                  <p className="text-3xl font-extrabold tabular-nums text-amber-300 sm:text-4xl">
                    {nearest.status === "berlangsung"
                      ? Math.max(0, daysUntil(nearest.end, today))
                      : Math.max(0, daysUntil(nearest.start, today))}
                  </p>
                  <p className="text-xs font-bold text-white">
                    {nearest.status === "berlangsung" ? "hari lagi ditutup" : "hari lagi"}
                  </p>
                </div>
                <a
                  href={googleCalendarUrl(nearest.title, nearest.start, nearest.end, nearest.note)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#1E3A8A] shadow-xs transition-opacity hover:opacity-90"
                >
                  <CalendarPlus className="size-3.5" /> Pengingat
                </a>
              </div>
            </div>
          </div>

          {upcoming.length > 1 ? (
            <div className="grid gap-3 sm:grid-cols-3">
              {upcoming.map((e) => {
                const st = STATUS[e.status];
                const d = e.status === "berlangsung" ? daysUntil(e.end, today) : daysUntil(e.start, today);
                return (
                  <div key={e.id} className="card-surface card-lift border-l-4 border-l-primary p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[10px] font-extrabold uppercase tracking-wide text-primary">
                        {jalurLabel(e.jalur)}
                      </p>
                      <StatusPill kind={st.kind}>{st.label}</StatusPill>
                    </div>
                    <p className="mt-1 truncate text-sm font-bold text-foreground" title={e.title}>
                      {e.title}
                    </p>
                    <p className="mt-1 text-primary">
                      <span className="text-2xl font-extrabold tabular-nums">{Math.max(0, d)}</span>{" "}
                      <span className="text-xs font-bold">
                        {e.status === "berlangsung" ? "hari tersisa" : "hari lagi"}
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {formatDateRange(e.start, e.end)}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : null}
        </section>
      ) : null}

      <PillTabs
        label="Filter jalur masuk"
        items={filters}
        value={jalur ?? "Semua"}
        onChange={(v) =>
          void navigate({
            to: ".",
            search: v === "Semua" ? {} : { jalur: v },
            replace: true,
            resetScroll: false,
          })
        }
      />

      <InfoNote>
        Agenda <strong>Resmi</strong> mengikuti jadwal SNPMB 2027. Agenda <strong>Perkiraan</strong>{" "}
        (TKA dan Jalur Mandiri) disusun dari pola tahun sebelumnya dan bisa berubah — selalu cek
        laman resmi panitia atau PTN tujuan.
      </InfoNote>

      <div className="flex flex-wrap gap-2 text-sm" aria-label="Ringkasan status">
        {(["berlangsung", "segera", "selesai"] as const).map((s) => (
          <StatusPill key={s} kind={STATUS[s].kind} className="px-3 py-1 text-xs">
            {count(s)} {STATUS[s].label}
          </StatusPill>
        ))}
      </div>

      <section id="timeline" aria-label="Timeline" className="scroll-mt-20 space-y-6">
        {active.length === 0 && finished.length === 0 ? (
          <div className="card-surface p-6 text-center text-sm text-muted-foreground">
            Belum ada agenda pada jalur ini. Coba pilih jalur lain untuk melihat timeline lengkap.
          </div>
        ) : null}
        {active.length > 0 ? (
          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-foreground">Berlangsung & akan datang</h2>
            <Timeline rows={active} today={today} nextId={nextId} />
          </div>
        ) : null}
        {finished.length > 0 ? (
          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-muted-foreground">Sudah selesai</h2>
            <Timeline rows={finished} today={today} nextId={null} />
          </div>
        ) : null}
      </section>
    </div>
  );
}
