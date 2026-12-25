import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

import { PageHeader } from "@/components/page-bits";
import { Button } from "@/components/ui/button";
import { daysUntil, eventStatus, type EventStatus } from "@/lib/calc";
import { formatDateRange, todayISO } from "@/lib/format";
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

const STATUS: Record<EventStatus, { label: string; badge: string; dot: string }> = {
  segera: { label: "Segera", badge: "bg-highlight/20 text-primary", dot: "bg-highlight" },
  berlangsung: { label: "Berlangsung", badge: "bg-cta text-cta-foreground", dot: "bg-cta" },
  selesai: { label: "Selesai", badge: "bg-muted text-muted-foreground", dot: "bg-border" },
};

function JadwalSeleksiPage() {
  const { jalur } = Route.useSearch();
  const navigate = Route.useNavigate();
  const today = todayISO();

  const events = SELEKSI_EVENTS.filter((e) => !jalur || e.jalur === jalur)
    .map((e) => ({ ...e, status: eventStatus(e.start, e.end, today) }))
    .sort((a, b) => a.start.localeCompare(b.start) || a.end.localeCompare(b.end));
  const count = (s: EventStatus) => events.filter((e) => e.status === s).length;
  const filters: { value: Jalur | null; label: string }[] = [
    { value: null, label: "Semua" },
    ...JALUR.map((j) => ({ value: j, label: j === "Mandiri" ? "Jalur Mandiri" : j })),
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Jadwal Seleksi PTN"
        desc="Tanggal penting SNBP, SNBT, TKA, dan Jalur Mandiri PTN 2027 dalam satu timeline."
        action={
          <Button asChild variant="outline" size="sm" className="rounded-full">
            <a href={SNPMB_SOURCE_URL} target="_blank" rel="noopener noreferrer">
              Jadwal resmi SNPMB <ExternalLink />
            </a>
          </Button>
        }
      />

      <div className="rounded-2xl border border-highlight/30 bg-highlight/10 p-4 text-sm text-primary">
        Agenda bertanda <strong>Resmi</strong> mengikuti jadwal SNPMB 2027. Agenda bertanda{" "}
        <strong>Perkiraan</strong> (TKA dan Jalur Mandiri) disusun dari pola tahun sebelumnya dan
        bisa berubah — selalu cek laman resmi panitia atau PTN tujuan.
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter jalur masuk">
        {filters.map((f) => {
          const active = (jalur ?? null) === f.value;
          return (
            <Button
              key={f.label}
              type="button"
              size="sm"
              variant={active ? "default" : "outline"}
              aria-pressed={active}
              className="rounded-full"
              onClick={() =>
                navigate({
                  to: ".",
                  search: f.value ? { jalur: f.value } : {},
                  replace: true,
                  resetScroll: false,
                })
              }
            >
              {f.label}
            </Button>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {(["berlangsung", "segera", "selesai"] as const).map((s) => (
          <div key={s} className="card-surface p-3 text-center sm:p-4">
            <p className="text-2xl font-extrabold tabular-nums text-foreground">{count(s)}</p>
            <p className="text-xs font-semibold text-muted-foreground">{STATUS[s].label}</p>
          </div>
        ))}
      </div>

      <ol
        className="relative space-y-3 border-l-2 border-border pl-5 sm:pl-6"
        aria-label="Timeline"
      >
        {events.map((e) => {
          const st = STATUS[e.status];
          const days = daysUntil(e.start, today);
          return (
            <li key={e.id} className="relative">
              <span
                aria-hidden
                className={cn(
                  "absolute -left-[27px] top-5 size-3 rounded-full ring-4 ring-background sm:-left-[31px]",
                  st.dot,
                )}
              />
              <article
                className={cn(
                  "card-surface p-4",
                  e.status === "berlangsung" && "border-cta",
                  e.status === "selesai" && "opacity-70",
                )}
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-primary-foreground">
                    {e.jalur === "Mandiri" ? "Jalur Mandiri" : e.jalur}
                  </span>
                  <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", st.badge)}>
                    {st.label}
                    {e.status === "segera" ? ` · H-${days}` : ""}
                  </span>
                  <span className="rounded-full border border-border px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                    {e.official ? "Resmi" : "Perkiraan"}
                  </span>
                </div>
                <h2 className="mt-2 text-base font-bold text-foreground">{e.title}</h2>
                <p className="mt-0.5 text-sm font-semibold text-primary">
                  {formatDateRange(e.start, e.end)}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{e.note}</p>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
