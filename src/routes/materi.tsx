import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  RotateCcw,
  Search,
  Sparkles,
} from "lucide-react";
import { z } from "zod";

import { EmptyState, PageHero, StatusPill, SubtestBadge } from "@/components/page-bits";
import { OptionList, Passage } from "@/components/quiz";
import { SkulingCTA } from "@/components/skuling";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MATERI, OPTION_LETTERS, type Materi } from "@/lib/materi-data";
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
        content:
          "Ringkasan materi inti, rumus cepat, jebakan soal, dan latihan interaktif untuk 7 subtes SNBT.",
      },
      { property: "og:title", content: "Materi & Cheat-Sheet SNBT — Sobat PTN" },
      {
        property: "og:description",
        content: "Ringkasan materi, trik cepat, dan latihan soal A–E untuk 7 subtes SNBT.",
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
  LIP: "bg-rose-100 text-rose-800 border-rose-200",
  LBE: "bg-emerald-100 text-emerald-800 border-emerald-200",
  PM: "bg-indigo-100 text-indigo-800 border-indigo-200",
};

type ProgressFilter = "semua" | "belum" | "selesai";

function normalizeSubtestParam(raw: string | undefined): SubtestId | null {
  if (!raw) return null;
  const upper = raw.toUpperCase();
  if (upper === "LBI") return "LIP";
  return SUBTEST_IDS.find((id) => id === upper) ?? null;
}

function MateriPage() {
  const { data, update } = useStore();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const q = search.q ?? "";
  const subtes = normalizeSubtestParam(search.subtes);
  const [statusFilter, setStatusFilter] = useState<ProgressFilter>("semua");
  const [activeTopic, setActiveTopic] = useState<Materi | null>(null);
  const [detailTab, setDetailTab] = useState<"cheatsheet" | "latihan">("cheatsheet");
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const learned = useMemo(() => new Set(data.learned), [data.learned]);
  const doneCount = MATERI.filter((m) => learned.has(m.id)).length;
  const pct = MATERI.length ? Math.round((doneCount / MATERI.length) * 100) : 0;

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

  const toggleLearned = (id: string) =>
    update((d) => ({
      ...d,
      learned: d.learned.includes(id) ? d.learned.filter((x) => x !== id) : [...d.learned, id],
    }));

  const openTopic = (topic: Materi, initialTab: "cheatsheet" | "latihan" = "cheatsheet") => {
    setActiveTopic(topic);
    setDetailTab(initialTab);
  };

  return (
    <div className="tone-blue space-y-5">
      <PageHero
        tone="blue"
        eyebrow="7 Subtes Resmi SNBT"
        title="Materi &"
        highlight="Latihan Soal"
        desc="Cheat-sheet konsep inti, rumus & trik cepat, jebakan umum UTBK, serta latihan soal interaktif per topik."
      />

      {/* Header ringkas + Progress bar */}
      <section className="card-surface p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
              Progres Penyelesaian Materi
            </p>
            <p className="mt-0.5 text-lg font-extrabold text-foreground sm:text-xl">
              {doneCount} dari {MATERI.length} topik selesai{" "}
              <span className="text-sm font-bold text-primary">({pct}%)</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { value: "semua", label: "Semua" },
                { value: "belum", label: "Belum" },
                { value: "selesai", label: "Selesai" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={statusFilter === opt.value}
                onClick={() => setStatusFilter(opt.value)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-bold transition-colors",
                  statusFilter === opt.value
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:bg-accent",
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        <Progress value={pct} className="mt-3 h-2.5" aria-label="Progress penyelesaian materi" />
      </section>

      {/* Kolom pencarian + Filter chip subtes */}
      <section className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) =>
              void navigate({
                to: ".",
                search: (prev) => ({ ...prev, q: e.target.value || undefined }),
                replace: true,
              })
            }
            placeholder="Cari topik materi, rumus cepat, atau kata kunci subtes..."
            aria-label="Cari topik materi"
            className="h-11 rounded-full bg-card pl-10"
          />
        </div>

        <div
          className="flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Filter subtes materi"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subtes === null}
            onClick={() =>
              void navigate({
                to: ".",
                search: (prev) => ({ ...prev, subtes: undefined }),
                replace: true,
              })
            }
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors sm:text-sm",
              subtes === null
                ? "border-primary bg-primary text-primary-foreground shadow-xs"
                : "border-border bg-card text-muted-foreground hover:bg-accent",
            )}
          >
            Semua ({MATERI.length})
          </button>
          {SUBTEST_IDS.map((id) => {
            const active = subtes === id;
            const count = MATERI.filter((m) => m.subtest === id).length;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                title={SUBTESTS[id].name}
                onClick={() =>
                  void navigate({
                    to: ".",
                    search: (prev) => ({ ...prev, subtes: active ? undefined : id }),
                    replace: true,
                  })
                }
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors sm:text-sm",
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-xs"
                    : "border-border bg-card text-muted-foreground hover:bg-accent",
                )}
              >
                {id} ({count})
              </button>
            );
          })}
        </div>

        {subtes && (
          <p className="text-xs font-semibold text-muted-foreground">
            Menampilkan subtes:{" "}
            <span className="font-bold text-foreground">
              {subtes} — {SUBTESTS[subtes].name}
            </span>
          </p>
        )}
      </section>

      {/* Grid Kartu Materi (1 col mobile, 2-3 col desktop) */}
      {results.length === 0 ? (
        <EmptyState
          icon={<BookOpen />}
          title="Topik materi tidak ditemukan"
          desc="Coba ubah kata kunci pencarian atau pilih filter subtes 'Semua'."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {results.map((m) => {
            const isDone = learned.has(m.id);
            const topicCheckedCount = m.questions.filter((qItem) => checked[qItem.id]).length;
            return (
              <article
                key={m.id}
                className={cn(
                  "card-surface card-lift flex flex-col justify-between p-4 sm:p-5",
                  isDone && "border-emerald-200/90 bg-emerald-50/20",
                )}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <SubtestBadge id={m.subtest} className={SUBTEST_ACCENT[m.subtest]} />
                    <button
                      type="button"
                      onClick={() => toggleLearned(m.id)}
                      className="inline-flex items-center gap-1 rounded-full text-xs font-bold transition-opacity hover:opacity-80"
                      aria-label={isDone ? `Tandai ${m.title} belum selesai` : `Tandai ${m.title} selesai`}
                    >
                      {isDone ? (
                        <StatusPill kind="good">
                          <CheckCircle2 className="mr-1 inline size-3" /> Selesai
                        </StatusPill>
                      ) : (
                        <StatusPill kind="muted">
                          <Circle className="mr-1 inline size-3" /> Belum
                        </StatusPill>
                      )}
                    </button>
                  </div>

                  <div>
                    <h3 className="text-base font-extrabold leading-snug text-foreground">
                      {m.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {m.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/70 pt-3">
                  <span className="text-[11px] font-semibold text-muted-foreground">
                    {m.questions.length} soal latihan
                    {topicCheckedCount > 0 ? ` · ${topicCheckedCount} dicek` : ""}
                  </span>
                  <Button
                    size="sm"
                    variant="default"
                    className="rounded-full text-xs font-bold"
                    onClick={() => openTopic(m, "cheatsheet")}
                  >
                    Buka Detail <ArrowRight className="size-3.5" />
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Banner CTA halus ke Skuling */}
      <SkulingCTA>
        Lanjutkan latihan intensif 7 subtes SNBT dengan bank soal HOTS &amp; pembahasan IRT di{" "}
        <strong>Skuling</strong> — pakai kode <strong>SKL-GASAMBIS</strong> saat checkout untuk
        diskon 10%.
      </SkulingCTA>

      {/* Dialog Detail Topik: Tab Cheat-Sheet & Tab Latihan Soal Interaktif */}
      <Dialog
        open={activeTopic !== null}
        onOpenChange={(open) => {
          if (!open) setActiveTopic(null);
        }}
      >
        {activeTopic && (
          <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto p-4 sm:p-6">
            <DialogHeader className="space-y-2 text-left">
              <div className="flex flex-wrap items-center justify-between gap-2 pr-6">
                <div className="flex flex-wrap items-center gap-2">
                  <SubtestBadge
                    id={activeTopic.subtest}
                    className={SUBTEST_ACCENT[activeTopic.subtest]}
                  />
                  <span className="text-xs font-bold text-muted-foreground">
                    {SUBTESTS[activeTopic.subtest].name}
                  </span>
                </div>
                <Button
                  size="sm"
                  variant={learned.has(activeTopic.id) ? "secondary" : "outline"}
                  className="h-8 rounded-full text-xs font-bold"
                  onClick={() => toggleLearned(activeTopic.id)}
                >
                  {learned.has(activeTopic.id) ? (
                    <>
                      <CheckCircle2 className="size-3.5 text-emerald-600" /> Sudah Selesai
                    </>
                  ) : (
                    <>
                      <Circle className="size-3.5" /> Tandai Selesai
                    </>
                  )}
                </Button>
              </div>
              <DialogTitle className="text-lg font-extrabold sm:text-xl">
                {activeTopic.title}
              </DialogTitle>
              <DialogDescription className="text-sm">{activeTopic.summary}</DialogDescription>
            </DialogHeader>

            <Tabs
              value={detailTab}
              onValueChange={(v) => setDetailTab(v === "latihan" ? "latihan" : "cheatsheet")}
              className="mt-2"
            >
              <TabsList className="grid w-full grid-cols-2 rounded-xl">
                <TabsTrigger value="cheatsheet" className="gap-1.5 text-xs font-bold sm:text-sm">
                  <BookOpen className="size-4" /> Cheat-Sheet & Trik
                </TabsTrigger>
                <TabsTrigger value="latihan" className="gap-1.5 text-xs font-bold sm:text-sm">
                  <ClipboardCheck className="size-4" /> Latihan Soal ({activeTopic.questions.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="cheatsheet" className="mt-4 space-y-4">
                <div className="rounded-2xl border border-border bg-muted/40 p-4">
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-primary">
                    <Sparkles className="size-3.5" /> Rangkuman Konsep & Rumus Cepat
                  </p>
                  <ul className="space-y-2 text-sm leading-relaxed text-foreground">
                    {activeTopic.points.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4">
                  <p className="mb-1 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-900">
                    <AlertTriangle className="size-3.5" /> Jebakan Umum UTBK
                  </p>
                  <p className="text-sm leading-relaxed text-amber-950">{activeTopic.trap}</p>
                </div>

                {activeTopic.example && (
                  <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-4">
                    <p className="mb-1 text-xs font-extrabold uppercase tracking-wider text-blue-900">
                      Contoh Penerapan
                    </p>
                    <p className="text-sm leading-relaxed text-blue-950">{activeTopic.example}</p>
                  </div>
                )}

                <div className="flex justify-end">
                  <Button
                    className="rounded-full font-bold"
                    onClick={() => setDetailTab("latihan")}
                  >
                    Uji Pemahaman ({activeTopic.questions.length} Soal)
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="latihan" className="mt-4 space-y-4">
                <TopicQuizPanel
                  topic={activeTopic}
                  picked={picked}
                  checked={checked}
                  onPick={(qId, idx) =>
                    setPicked((prev) => ({
                      ...prev,
                      [qId]: idx,
                    }))
                  }
                  onCheck={(qId) =>
                    setChecked((prev) => ({
                      ...prev,
                      [qId]: true,
                    }))
                  }
                  onCheckAll={() => {
                    const next: Record<string, boolean> = {};
                    for (const qItem of activeTopic.questions) {
                      if (picked[qItem.id] !== undefined) next[qItem.id] = true;
                    }
                    setChecked((prev) => ({ ...prev, ...next }));
                  }}
                  onReset={() => {
                    setPicked((prev) => {
                      const next = { ...prev };
                      for (const qItem of activeTopic.questions) delete next[qItem.id];
                      return next;
                    });
                    setChecked((prev) => {
                      const next = { ...prev };
                      for (const qItem of activeTopic.questions) delete next[qItem.id];
                      return next;
                    });
                  }}
                />
              </TabsContent>
            </Tabs>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}

function TopicQuizPanel({
  topic,
  picked,
  checked,
  onPick,
  onCheck,
  onCheckAll,
  onReset,
}: {
  topic: Materi;
  picked: Record<string, number>;
  checked: Record<string, boolean>;
  onPick: (qId: string, idx: number) => void;
  onCheck: (qId: string) => void;
  onCheckAll: () => void;
  onReset: () => void;
}) {
  const checkedQuestions = topic.questions.filter((q) => checked[q.id]);
  const correctCount = checkedQuestions.filter((q) => picked[q.id] === q.answer).length;
  const answeredCount = topic.questions.filter((q) => picked[q.id] !== undefined).length;

  return (
    <div className="space-y-4">
      {/* Skor ringkas */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-muted/40 p-3.5">
        <div className="text-xs sm:text-sm">
          <span className="font-bold text-foreground">
            Skor Sementara: {correctCount}/{topic.questions.length} benar
          </span>
          <span className="ml-2 text-muted-foreground">
            ({answeredCount} terjawab, {checkedQuestions.length} dicek)
          </span>
        </div>
        <div className="flex items-center gap-2">
          {answeredCount > checkedQuestions.length && (
            <Button size="sm" variant="default" className="h-8 rounded-full text-xs" onClick={onCheckAll}>
              Cek Semua Jawaban
            </Button>
          )}
          {answeredCount > 0 && (
            <Button size="sm" variant="ghost" className="h-8 rounded-full text-xs" onClick={onReset}>
              <RotateCcw className="size-3.5" /> Reset
            </Button>
          )}
        </div>
      </div>

      {topic.questions.map((qItem, idx) => {
        const chosen = picked[qItem.id];
        const isChecked = Boolean(checked[qItem.id]);
        const isCorrect = isChecked && chosen === qItem.answer;

        return (
          <div key={qItem.id} className="space-y-3 rounded-2xl border border-border bg-card p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-primary">
                Soal {idx + 1} dari {topic.questions.length}
              </span>
              {isChecked && (
                <StatusPill kind={isCorrect ? "good" : "bad"}>
                  {isCorrect
                    ? "Benar"
                    : `Salah · Kunci ${OPTION_LETTERS[qItem.answer]}`}
                </StatusPill>
              )}
            </div>

            {qItem.passage && <Passage text={qItem.passage} />}
            <p className="text-sm font-semibold leading-relaxed text-foreground">{qItem.question}</p>

            <OptionList
              label={`Pilihan jawaban soal ${idx + 1}`}
              options={qItem.options}
              selected={chosen ?? null}
              reveal={isChecked}
              answer={qItem.answer}
              onSelect={(optIdx: number) => {
                if (!isChecked) onPick(qItem.id, optIdx);
              }}
            />

            {!isChecked ? (
              <div className="flex justify-end">
                <Button
                  size="sm"
                  className="rounded-full text-xs font-bold"
                  disabled={chosen === undefined}
                  onClick={() => onCheck(qItem.id)}
                >
                  Cek Jawaban
                </Button>
              </div>
            ) : (
              <div className="rounded-xl border border-border bg-muted/40 p-3.5">
                <p className="mb-1.5 text-xs font-extrabold uppercase tracking-wider text-foreground">
                  Pembahasan Langkah demi Langkah
                </p>
                <ol className="space-y-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {qItem.steps.map((step, sIdx) => (
                    <li key={step} className="flex gap-2">
                      <span className="font-bold text-primary">{sIdx + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
