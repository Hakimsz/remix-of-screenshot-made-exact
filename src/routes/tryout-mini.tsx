import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  RotateCcw,
  Timer,
  XCircle,
} from "lucide-react";

import { Mascot } from "@/components/mascot";
import { PageHeader, Panel, SubtestBadge } from "@/components/page-bits";
import { OptionList, Passage } from "@/components/quiz";
import { TryoutFullCTA } from "@/components/skuling";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { miniTryoutResult } from "@/lib/calc";
import { OPTION_LETTERS } from "@/lib/materi-data";
import { TRYOUT_MINUTES, TRYOUT_QUESTIONS } from "@/lib/tryout-data";
import { SUBTESTS } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/tryout-mini")({
  head: () => ({
    meta: [
      { title: "Tryout UTBK Mini — Simulasi Cepat 7 Subtes | Sobat PTN" },
      {
        name: "description",
        content:
          "Simulasi diagnostik gratis: 7 soal HOTS mewakili 7 subtes SNBT dalam 10 menit, lengkap dengan rapor mini dan pembahasan langkah demi langkah.",
      },
      { property: "og:title", content: "Tryout UTBK Mini — Simulasi Cepat 7 Subtes" },
      {
        property: "og:description",
        content: "7 soal HOTS, 10 menit, langsung dapat rapor diagnostik dan pembahasan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TryoutMiniPage,
});

const TOTAL_SECONDS = TRYOUT_MINUTES * 60;
const KEYS = TRYOUT_QUESTIONS.map((q) => q.answer);

function clock(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

type Phase = "intro" | "run" | "result";

function TryoutMiniPage() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [answers, setAnswers] = useState<(number | null)[]>(() => KEYS.map(() => null));
  const [index, setIndex] = useState(0);
  const [endAt, setEndAt] = useState(0);
  const [remaining, setRemaining] = useState(TOTAL_SECONDS);
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    if (phase !== "run") return;
    const tick = () => {
      const left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) {
        setTimedOut(true);
        setPhase("result");
      }
    };
    tick();
    const id = window.setInterval(tick, 250);
    return () => window.clearInterval(id);
  }, [phase, endAt]);

  const start = () => {
    setAnswers(KEYS.map(() => null));
    setIndex(0);
    setTimedOut(false);
    setRemaining(TOTAL_SECONDS);
    setEndAt(Date.now() + TOTAL_SECONDS * 1000);
    setPhase("run");
    window.scrollTo({ top: 0 });
  };

  if (phase === "intro") {
    return (
      <div className="space-y-5">
        <PageHeader
          title="Tryout UTBK Mini"
          desc="Simulasi cepat 7 subtes SNBT — gratis, tanpa daftar."
        />
        <section className="card-surface p-5 sm:p-8">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 sm:gap-4">
            <Mascot className="h-36 sm:h-48" />
            <p className="relative min-w-0 rounded-2xl rounded-bl-sm bg-accent px-4 py-3 text-base font-bold text-accent-foreground sm:text-lg">
              Siap uji kemampuanmu dalam 10 menit? 💪
            </p>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              ["7 soal HOTS", "Satu soal mewakili tiap subtes: PU, PPU, PBM, PK, LBI, LBE, PM."],
              [
                `${TRYOUT_MINUTES} menit`,
                "Timer berjalan terus. Saat waktu habis, jawaban otomatis dikumpulkan.",
              ],
              [
                "Rapor mini",
                "Estimasi skor, subtes benar/salah, dan pembahasan langkah demi langkah.",
              ],
            ].map(([title, desc]) => (
              <li key={title} className="rounded-2xl bg-muted/60 p-4">
                <p className="font-extrabold text-primary">{title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
              </li>
            ))}
          </ul>
          <Button
            variant="cta"
            size="lg"
            className="mt-6 w-full rounded-full sm:w-auto"
            onClick={start}
          >
            <Timer /> Mulai Tryout Mini
          </Button>
        </section>
      </div>
    );
  }

  if (phase === "run") {
    const q = TRYOUT_QUESTIONS[index];
    if (!q) return null;
    const answeredCount = answers.filter((a) => a !== null).length;
    const last = index === TRYOUT_QUESTIONS.length - 1;
    const urgent = remaining <= 60;
    return (
      <div className="space-y-4">
        <div className="card-surface sticky top-16 z-20 p-3 sm:p-4">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <p className="min-w-0 truncate text-sm font-bold">
              Soal {index + 1} dari {TRYOUT_QUESTIONS.length} · {answeredCount} terjawab
            </p>
            <p
              role="timer"
              aria-label="Sisa waktu"
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-extrabold tabular-nums",
                urgent
                  ? "bg-destructive text-destructive-foreground"
                  : "bg-primary text-primary-foreground",
              )}
            >
              <Timer className="size-4" /> {clock(remaining)}
            </p>
          </div>
          <Progress
            value={(remaining / TOTAL_SECONDS) * 100}
            className="mt-3 h-2"
            aria-label="Sisa waktu tryout"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Navigasi soal">
          {TRYOUT_QUESTIONS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-current={i === index ? "step" : undefined}
              aria-label={`Soal ${i + 1} ${item.subtest}${answers[i] !== null && answers[i] !== undefined ? ", terjawab" : ""}`}
              onClick={() => setIndex(i)}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors",
                i === index
                  ? "border-primary bg-primary text-primary-foreground"
                  : (answers[i] ?? null) !== null
                    ? "border-primary/40 bg-accent text-accent-foreground"
                    : "border-border bg-card text-muted-foreground",
              )}
            >
              {i + 1}. {item.subtest}
            </button>
          ))}
        </div>

        <article className="card-surface space-y-4 p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <SubtestBadge id={q.subtest} />
            <span className="text-xs text-muted-foreground">{SUBTESTS[q.subtest].name}</span>
          </div>
          {q.passage ? <Passage text={q.passage} /> : null}
          <h2 className="text-base font-semibold leading-relaxed sm:text-lg">{q.question}</h2>
          <OptionList
            label={`Pilihan jawaban soal ${index + 1}`}
            options={q.options}
            selected={answers[index] ?? null}
            answer={q.answer}
            reveal={false}
            onSelect={(choice) =>
              setAnswers((prev) => prev.map((a, i) => (i === index ? choice : a)))
            }
          />
        </article>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            variant="outline"
            className="rounded-full"
            disabled={index === 0}
            onClick={() => setIndex((i) => i - 1)}
          >
            <ChevronLeft /> Sebelumnya
          </Button>
          <div className="flex flex-wrap gap-2">
            {last ? null : (
              <Button className="rounded-full" onClick={() => setIndex((i) => i + 1)}>
                Berikutnya <ChevronRight />
              </Button>
            )}
            <Button
              variant={last ? "cta" : "outline"}
              className="rounded-full"
              onClick={() => {
                setPhase("result");
                window.scrollTo({ top: 0 });
              }}
            >
              <Flag /> Selesai & Lihat Rapor
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const result = miniTryoutResult(answers, KEYS);
  const used = TOTAL_SECONDS - remaining;
  return (
    <div className="space-y-5">
      <PageHeader
        title="Rapor Diagnostik Mini"
        desc={
          timedOut
            ? "Waktu habis — jawabanmu otomatis dikumpulkan."
            : `Selesai dalam ${clock(used)} dari ${TRYOUT_MINUTES} menit.`
        }
        action={
          <Button variant="outline" className="rounded-full" onClick={start}>
            <RotateCcw /> Ulangi Tryout
          </Button>
        }
      />

      <section className="card-surface grid gap-4 p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:p-6">
        <div className="rounded-2xl bg-primary px-6 py-5 text-center text-primary-foreground">
          <p className="text-xs font-bold uppercase tracking-wide opacity-80">Estimasi skor</p>
          <p className="text-5xl font-extrabold tabular-nums" data-testid="mini-score">
            {result.score}
          </p>
          <p className="text-xs opacity-80">dari 1000</p>
        </div>
        <div className="min-w-0">
          <p className="text-lg font-extrabold">
            {result.correctCount} benar dari {result.total} soal
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Estimasi kasar: 300 poin dasar + 100 poin per jawaban benar. Skor UTBK asli memakai
            penilaian IRT dengan jumlah soal jauh lebih banyak, jadi anggap angka ini gambaran awal.
          </p>
        </div>
      </section>

      <TryoutFullCTA />

      <Panel
        title="Hasil per subtes"
        desc="Subtes yang salah atau kosong jadi prioritas latihanmu."
      >
        <ul className="grid gap-2 sm:grid-cols-2">
          {TRYOUT_QUESTIONS.map((q, i) => {
            const ok = result.correct[i] === true;
            const empty = (answers[i] ?? null) === null;
            return (
              <li
                key={q.id}
                className={cn(
                  "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border p-3",
                  ok ? "border-success/40 bg-success/10" : "border-destructive/30 bg-destructive/5",
                )}
              >
                <SubtestBadge id={q.subtest} />
                <span className="min-w-0 truncate text-sm font-semibold">
                  {SUBTESTS[q.subtest].name}
                </span>
                <span
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1 text-xs font-extrabold",
                    ok ? "text-success" : "text-destructive",
                  )}
                >
                  {ok ? <CheckCircle2 className="size-4" /> : <XCircle className="size-4" />}
                  {ok ? "Benar" : empty ? "Kosong" : "Salah"}
                </span>
              </li>
            );
          })}
        </ul>
      </Panel>

      <Panel title="Pembahasan langkah demi langkah">
        <div className="space-y-6">
          {TRYOUT_QUESTIONS.map((q, i) => (
            <article
              key={q.id}
              className="space-y-3 border-b border-border pb-6 last:border-0 last:pb-0"
            >
              <div className="flex flex-wrap items-center gap-2">
                <SubtestBadge id={q.subtest} />
                <span className="text-xs text-muted-foreground">
                  Soal {i + 1} · {SUBTESTS[q.subtest].name}
                </span>
              </div>
              {q.passage ? <Passage text={q.passage} /> : null}
              <h3 className="text-sm font-semibold leading-relaxed sm:text-base">{q.question}</h3>
              <OptionList
                label={`Pembahasan soal ${i + 1}`}
                options={q.options}
                selected={answers[i] ?? null}
                answer={q.answer}
                reveal
              />
              <div className="rounded-2xl bg-accent p-3">
                <p className="text-xs font-extrabold uppercase tracking-wide text-primary">
                  Pembahasan — jawaban {OPTION_LETTERS[q.answer]}
                </p>
                <ol className="mt-2 space-y-1.5">
                  {q.steps.map((step, n) => (
                    <li
                      key={step}
                      className="grid grid-cols-[auto_minmax(0,1fr)] gap-2 text-sm leading-relaxed"
                    >
                      <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                        {n + 1}
                      </span>
                      <span className="min-w-0">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}
        </div>
      </Panel>

      <div className="flex flex-wrap gap-2">
        <Button asChild className="rounded-full">
          <Link to="/materi" search={{ tab: "latihan" }}>
            Lanjut Latihan Soal per Subtes
          </Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/snbt">Catat skor di SNBT Tracker</Link>
        </Button>
      </div>
    </div>
  );
}
