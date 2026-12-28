import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, BookOpen, CheckCircle2, Circle, Search, Sparkles } from "lucide-react";
import { z } from "zod";

import { EmptyState, PageHero, PillTabs, StatusPill, SubtestBadge } from "@/components/page-bits";
import { OptionList, Passage } from "@/components/quiz";
import { SkulingCode, SkulingCTA, SkulingMiniCTA } from "@/components/skuling";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { LATIHAN, MATERI, OPTION_LETTERS } from "@/lib/materi-data";
import { useStore } from "@/lib/store";
import { SUBTEST_IDS, SUBTESTS, type SubtestId } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/materi")({
  validateSearch: z.object({
    q: z.string().optional(),
    subtes: z.string().optional(),
    tab: z.string().optional(),
  }),
  head: () => ({
    meta: [
      { title: "Materi & Cheat-Sheet SNBT — Sobat PTN" },
      {
        name: "description",
        content: "Ringkasan materi inti, jebakan soal, dan latihan model UTBK untuk 7 subtes SNBT.",
      },
      { property: "og:title", content: "Materi & Cheat-Sheet SNBT — Sobat PTN" },
      {
        property: "og:description",
        content: "Ringkasan materi, tips cepat, dan latihan soal untuk 7 subtes SNBT.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MateriPage,
});

const SUBTEST_ACCENT: Record<SubtestId, string> = {
  PU: "bg-blue-100 text-blue-800 border-blue-200",
  PPU: "bg-sky-100 text-sky-800 border-sky-200",
  PBM: "bg-violet-100 text-violet-800 border-violet-200",
  PK: "bg-amber-100 text-amber-900 border-amber-200",
  LBI: "bg-rose-100 text-rose-800 border-rose-200",
  LBE: "bg-emerald-100 text-emerald-800 border-emerald-200",
  PM: "bg-indigo-100 text-indigo-800 border-indigo-200",
};

type ProgressFilter = "semua" | "belum" | "selesai";

function MateriPage() {
  const { data, update } = useStore();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const q = search.q ?? "";
  const subtes = SUBTEST_IDS.find((id) => id === search.subtes) ?? null;
  const tab = search.tab === "latihan" ? "latihan" : "materi";
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [statusFilter, setStatusFilter] = useState<ProgressFilter>("semua");

  const learned = useMemo(() => new Set(data.learned), [data.learned]);
  const doneCount = MATERI.filter((m) => learned.has(m.id)).length;
  const pct = MATERI.length ? Math.round((doneCount / MATERI.length) * 100) : 0;

  const latihanDone = LATIHAN.filter((l) => picked[l.id] !== undefined);
  const latihanCorrect = latihanDone.filter((l) => picked[l.id] === l.answer).length;
  const latihanPct = LATIHAN.length ? Math.round((latihanDone.length / LATIHAN.length) * 100) : 0;

  const filteredLatihan = useMemo(
    () =>
      LATIHAN.filter((l) => !subtes || l.subtest === subtes).filter((l) => {
        if (statusFilter === "belum") return picked[l.id] === undefined;
        if (statusFilter === "selesai") return picked[l.id] !== undefined;
        return true;
      }),
    [picked, statusFilter, subtes],
  );

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return MATERI.filter((m) => !subtes || m.subtest === subtes)
      .filter((m) => {
        if (statusFilter === "belum") return !learned.has(m.id);
        if (statusFilter === "selesai") return learned.has(m.id);
        return true;
      })
      .filter(
        (m) =>
          term === "" ||
          [m.title, m.summary, m.trap, m.example ?? "", SUBTESTS[m.subtest].name, ...m.points].some(
            (s) => s.toLowerCase().includes(term),
          ),
      );
  }, [learned, q, statusFilter, subtes]);

  const toggle = (id: string) =>
    update((d) => ({
      ...d,
      learned: d.learned.includes(id) ? d.learned.filter((x) => x !== id) : [...d.learned, id],
    }));

  return (
    <div className="tone-blue space-y-5">
      <PageHero
        tone="blue"
        eyebrow="7 Subtes Resmi SNBT"
        title="Materi &"
        highlight="Latihan Soal"
        desc="Pahami ringkasan inti tiap subtes, kenali pola jebakan soal, lalu uji langsung lewat latihan singkat."
      >
        <div className="flex flex-wrap gap-2 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-card/20 px-3 py-1.5">
            <BookOpen className="size-3.5" /> {MATERI.length} topik ringkas
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-card/20 px-3 py-1.5">
            <Sparkles className="size-3.5" /> {LATIHAN.length} latihan model UTBK
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-card/20 px-3 py-1.5">
            <CheckCircle2 className="size-3.5" /> {doneCount}/{MATERI.length} dikuasai
          </span>
        </div>
      </PageHero>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <PillTabs
          label="Pilih tampilan materi atau latihan"
          value={tab}
          items={[
            { value: "materi", label: "Cheat-Sheet & Materi", emoji: "📚" },
            { value: "latihan", label: "Latihan Soal", emoji: "✍️" },
          ]}
          onChange={(v) => {
            setStatusFilter("semua");
            void navigate({
              to: ".",
              search: (prev) => ({ ...prev, tab: v === "latihan" ? "latihan" : undefined }),
              replace: true,
            });
          }}
        />
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter progres">
          {(
            [
              { value: "semua", label: "Semua" },
              {
                value: "belum",
                label: tab === "materi" ? "Belum dipelajari" : "Belum dijawab",
              },
              {
                value: "selesai",
                label: tab === "materi" ? "Sudah dipelajari" : "Sudah dijawab",
              },
            ] as const
          ).map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={statusFilter === f.value}
              onClick={() => setStatusFilter(f.value)}
              className={cn(
                "cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold transition-colors",
                statusFilter === f.value
                  ? "border-primary bg-accent text-primary"
                  : "border-border bg-card text-muted-foreground hover:bg-muted",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "materi" ? (
        <section className="card-surface space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-extrabold text-foreground">Progres belajar materi</p>
              <p className="text-xs text-muted-foreground">
                Tandai topik yang sudah kamu pahami agar mudah memantau kesiapan tiap subtes.
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-extrabold tabular-nums text-primary">{pct}%</p>
              <p className="text-[11px] font-semibold text-muted-foreground">
                {doneCount}/{MATERI.length} topik
              </p>
            </div>
          </div>
          <Progress value={pct} className="h-3" aria-label="Progres materi dipelajari" />
          <div className="grid grid-cols-4 gap-2 pt-1 sm:grid-cols-7">
            {SUBTEST_IDS.map((id) => {
              const items = MATERI.filter((m) => m.subtest === id);
              const done = items.filter((m) => learned.has(m.id)).length;
              const active = subtes === id;
              return (
                <button
                  key={id}
                  type="button"
                  title={SUBTESTS[id].name}
                  onClick={() =>
                    void navigate({
                      to: ".",
                      search: (prev) => ({ ...prev, subtes: active ? undefined : id }),
                      replace: true,
                    })
                  }
                  className={cn(
                    "cursor-pointer rounded-xl border px-2 py-2 text-center transition-colors",
                    active
                      ? "border-primary bg-primary text-primary-foreground shadow-xs"
                      : "border-border/80 bg-muted/30 hover:bg-accent",
                  )}
                >
                  <span className="block text-xs font-extrabold">{id}</span>
                  <span
                    className={cn(
                      "block text-[10px] font-semibold tabular-nums",
                      active ? "opacity-90" : "text-muted-foreground",
                    )}
                  >
                    {done}/{items.length}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ) : (
        <section className="card-surface space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-extrabold text-foreground">Progres latihan sesi ini</p>
              <p className="text-xs text-muted-foreground">
                Pilih jawaban untuk langsung melihat pembahasan dan tips pengerjaannya.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <StatusPill kind="good" className="px-3 py-1 text-xs">
                {latihanCorrect} benar
              </StatusPill>
              <StatusPill kind="info" className="px-3 py-1 text-xs">
                {latihanDone.length}/{LATIHAN.length} dijawab
              </StatusPill>
            </div>
          </div>
          <Progress value={latihanPct} className="h-3" aria-label="Progres latihan soal" />
        </section>
      )}

      <div className="space-y-3">
        {tab === "materi" ? (
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => {
                const v = e.target.value;
                void navigate({
                  to: ".",
                  search: (prev) => ({ ...prev, q: v || undefined }),
                  replace: true,
                });
              }}
              placeholder="Cari topik, mis. persentase, silogisme, konjungsi…"
              aria-label="Cari materi"
              className="h-11 rounded-full bg-card pl-10 shadow-2xs"
            />
          </div>
        ) : null}

        <div
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
          role="group"
          aria-label="Filter subtes"
        >
          {[null, ...SUBTEST_IDS].map((id) => (
            <button
              key={id ?? "semua"}
              type="button"
              aria-pressed={subtes === id}
              title={id ? SUBTESTS[id].name : "Semua subtes"}
              onClick={() =>
                void navigate({
                  to: ".",
                  search: (prev) => ({ ...prev, subtes: id ?? undefined }),
                  replace: true,
                })
              }
              className={cn(
                "shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors sm:text-sm",
                subtes === id
                  ? "border-primary bg-primary text-primary-foreground shadow-xs"
                  : "border-border bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              {id ? `${id}` : "Semua Subtes"}
            </button>
          ))}
        </div>
        {subtes ? (
          <p className="text-xs font-semibold text-muted-foreground">
            Menampilkan subtes: <span className="text-foreground">{SUBTESTS[subtes].name}</span>
          </p>
        ) : null}
      </div>

      {tab === "latihan" ? (
        filteredLatihan.length === 0 ? (
          <EmptyState
            icon={<Sparkles />}
            title="Tidak ada soal pada filter ini"
            desc="Ubah filter subtes atau status progres untuk melihat latihan lainnya."
            action={
              <Button
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={() => {
                  setStatusFilter("semua");
                  void navigate({
                    to: ".",
                    search: (prev) => ({ ...prev, subtes: undefined }),
                    replace: true,
                  });
                }}
              >
                Tampilkan semua soal
              </Button>
            }
          />
        ) : (
          <div className="space-y-4">
            {filteredLatihan.map((l, i) => {
              const choice = picked[l.id] ?? null;
              const answered = choice !== null;
              const right = choice === l.answer;
              return (
                <article
                  key={l.id}
                  className={cn(
                    "card-surface space-y-3.5 p-4 sm:p-5",
                    answered && right && "border-success/40",
                    answered && !right && "border-destructive/30",
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <SubtestBadge id={l.subtest} className={SUBTEST_ACCENT[l.subtest]} />
                      <span className="text-xs font-semibold text-muted-foreground">
                        {SUBTESTS[l.subtest].name} · Soal {i + 1}
                      </span>
                    </div>
                    {answered ? (
                      <StatusPill kind={right ? "good" : "bad"}>
                        {right ? "Benar" : "Perlu dicek"}
                      </StatusPill>
                    ) : (
                      <StatusPill kind="muted">Belum dijawab</StatusPill>
                    )}
                  </div>
                  {l.passage ? <Passage text={l.passage} /> : null}
                  <p className="text-sm font-semibold leading-relaxed text-foreground sm:text-base">
                    {l.question}
                  </p>
                  <OptionList
                    label={`Pilihan jawaban soal ${i + 1}`}
                    options={l.options}
                    selected={choice}
                    answer={l.answer}
                    reveal={answered}
                    onSelect={(index) => setPicked((p) => ({ ...p, [l.id]: index }))}
                  />
                  {answered ? (
                    <>
                      <div
                        role="status"
                        className={cn(
                          "rounded-2xl border p-3.5",
                          right
                            ? "border-success/40 bg-success/10"
                            : "border-destructive/30 bg-destructive/5",
                        )}
                      >
                        <p
                          className={cn(
                            "flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide",
                            right ? "text-success-ink" : "text-danger-ink",
                          )}
                        >
                          {right ? (
                            <>
                              <CheckCircle2 className="size-3.5" /> Benar!
                            </>
                          ) : (
                            <>
                              <AlertTriangle className="size-3.5" /> Belum tepat — jawaban:{" "}
                              {OPTION_LETTERS[l.answer]}
                            </>
                          )}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-foreground">
                          {l.explanation}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="rounded-full"
                          onClick={() =>
                            setPicked((p) => {
                              const { [l.id]: _removed, ...rest } = p;
                              return rest;
                            })
                          }
                        >
                          Coba lagi
                        </Button>
                      </div>
                      <SkulingMiniCTA>
                        Mau soal {l.subtest} lebih banyak? Latihan di <strong>Skuling</strong>,
                        diskon 10% pakai kode <SkulingCode />.
                      </SkulingMiniCTA>
                    </>
                  ) : null}
                </article>
              );
            })}
            <SkulingCTA>
              Sudah lancar di latihan singkat? Lanjut ke ratusan soal HOTS dan tryout di{" "}
              <strong>Skuling</strong> — pakai kode <SkulingCode /> untuk diskon{" "}
              <strong>10%</strong>.
            </SkulingCTA>
          </div>
        )
      ) : results.length === 0 ? (
        <EmptyState
          icon={<Search />}
          title="Materi tidak ditemukan"
          desc="Coba kata kunci lain atau ubah filter subtes dan status progres."
          action={
            <Button
              variant="outline"
              size="sm"
              className="rounded-full"
              onClick={() => {
                setStatusFilter("semua");
                void navigate({ to: ".", search: {}, replace: true });
              }}
            >
              Reset filter
            </Button>
          }
        />
      ) : (
        <Accordion type="multiple" className="space-y-3">
          {results.map((m) => {
            const done = learned.has(m.id);
            return (
              <AccordionItem
                key={m.id}
                value={m.id}
                className={cn(
                  "card-surface overflow-hidden border px-4 sm:px-5",
                  done && "border-success/35 bg-success/[0.03]",
                )}
              >
                <AccordionTrigger className="gap-3 py-4 hover:no-underline">
                  <div className="min-w-0 flex-1 text-left">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <SubtestBadge id={m.subtest} className={SUBTEST_ACCENT[m.subtest]} />
                      <span className="text-xs font-medium text-muted-foreground">
                        {SUBTESTS[m.subtest].name}
                      </span>
                      {done ? (
                        <StatusPill kind="good">
                          <CheckCircle2 className="size-3" /> Dipelajari
                        </StatusPill>
                      ) : null}
                    </div>
                    <p className="text-base font-bold text-foreground">{m.title}</p>
                    <p className="mt-0.5 text-sm font-normal text-muted-foreground">{m.summary}</p>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pb-5">
                  <ul className="space-y-2 rounded-2xl border border-border/60 bg-muted/25 p-3.5 sm:p-4">
                    {m.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-3.5">
                    <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-danger-ink">
                      <AlertTriangle className="size-3.5" /> Awas jebakan
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-foreground">{m.trap}</p>
                  </div>
                  {m.example ? (
                    <div className="rounded-2xl border border-primary/15 bg-accent/60 p-3.5">
                      <p className="text-xs font-extrabold uppercase tracking-wide text-primary">
                        Contoh
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-foreground">{m.example}</p>
                    </div>
                  ) : null}
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      variant={done ? "secondary" : "default"}
                      className="rounded-full"
                      aria-pressed={done}
                      onClick={() => toggle(m.id)}
                    >
                      {done ? (
                        <>
                          <CheckCircle2 /> Sudah dipelajari — batalkan
                        </>
                      ) : (
                        <>
                          <Circle /> Tandai Sudah Dipelajari
                        </>
                      )}
                    </Button>
                  </div>
                  <SkulingCTA>
                    Sudah paham teorinya? Langsung tes pakai ratusan soal HOTS di{" "}
                    <strong>Skuling</strong> (Kode Diskon: <SkulingCode />
                    ).
                  </SkulingCTA>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      )}
    </div>
  );
}
