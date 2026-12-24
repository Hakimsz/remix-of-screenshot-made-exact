import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, Circle, Search } from "lucide-react";
import { z } from "zod";

import { EmptyState, PageHeader, SubtestBadge } from "@/components/page-bits";
import { SkulingCode, SkulingCTA } from "@/components/skuling";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { MATERI } from "@/lib/materi-data";
import { useStore } from "@/lib/store";
import { SUBTEST_IDS, SUBTESTS } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/materi")({
  validateSearch: z.object({ q: z.string().optional(), subtes: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Materi & Cheat-Sheet SNBT — Sobat PTN" },
      {
        name: "description",
        content:
          "Cheat-sheet dan rumus cepat 7 subtes SNBT: jebakan implikasi, persentase bertingkat, konjungsi kalimat efektif, dan lainnya.",
      },
      { property: "og:title", content: "Materi & Cheat-Sheet SNBT — Sobat PTN" },
      {
        property: "og:description",
        content: "Ringkasan materi, rumus cepat, dan jebakan soal untuk 7 subtes SNBT.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MateriPage,
});

function MateriPage() {
  const { data, update } = useStore();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const q = search.q ?? "";
  const subtes = SUBTEST_IDS.find((id) => id === search.subtes) ?? null;

  const learned = new Set(data.learned);
  const doneCount = MATERI.filter((m) => learned.has(m.id)).length;
  const pct = Math.round((doneCount / MATERI.length) * 100);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return MATERI.filter((m) => !subtes || m.subtest === subtes).filter(
      (m) =>
        term === "" ||
        [m.title, m.summary, m.trap, m.example ?? "", SUBTESTS[m.subtest].name, ...m.points].some(
          (s) => s.toLowerCase().includes(term),
        ),
    );
  }, [q, subtes]);

  const toggle = (id: string) =>
    update((d) => ({
      ...d,
      learned: d.learned.includes(id) ? d.learned.filter((x) => x !== id) : [...d.learned, id],
    }));

  return (
    <div className="space-y-5">
      <PageHeader
        title="Materi & Cheat-Sheet"
        desc="Rumus cepat dan jebakan soal, dikelompokkan per subtes SNBT."
      />

      <div className="card-surface p-4">
        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="text-sm font-bold">Progres materi</p>
          <p className="text-sm font-bold tabular-nums text-primary">
            {doneCount}/{MATERI.length} dipelajari ({pct}%)
          </p>
        </div>
        <Progress value={pct} className="h-3" aria-label="Progres materi dipelajari" />
      </div>

      <div className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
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
            placeholder="Cari materi, mis. persentase, silogisme, konjungsi…"
            aria-label="Cari materi"
            className="h-11 rounded-full bg-card pl-9"
          />
        </div>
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
                "shrink-0 rounded-full border px-4 py-1.5 text-sm font-bold transition-colors",
                subtes === id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:bg-accent",
              )}
            >
              {id ?? "Semua"}
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <EmptyState
          icon={<Search />}
          title="Materi tidak ditemukan"
          desc="Coba kata kunci lain atau pilih subtes yang berbeda."
        />
      ) : (
        <Accordion type="multiple" className="space-y-3">
          {results.map((m) => {
            const done = learned.has(m.id);
            return (
              <AccordionItem key={m.id} value={m.id} className="card-surface border px-4">
                <AccordionTrigger className="gap-3 py-4 hover:no-underline">
                  <div className="min-w-0 flex-1 text-left">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <SubtestBadge id={m.subtest} />
                      <span className="text-xs text-muted-foreground">
                        {SUBTESTS[m.subtest].name}
                      </span>
                      {done ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-success">
                          <CheckCircle2 className="size-3.5" /> Dipelajari
                        </span>
                      ) : null}
                    </div>
                    <p className="text-base font-bold">{m.title}</p>
                    <p className="mt-0.5 text-sm font-normal text-muted-foreground">{m.summary}</p>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pb-4">
                  <ul className="space-y-2">
                    {m.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm leading-relaxed">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-highlight" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-3">
                    <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-destructive">
                      <AlertTriangle className="size-3.5" /> Awas jebakan
                    </p>
                    <p className="mt-1 text-sm leading-relaxed">{m.trap}</p>
                  </div>
                  {m.example ? (
                    <div className="rounded-2xl bg-accent p-3">
                      <p className="text-xs font-extrabold uppercase tracking-wide text-primary">
                        Contoh
                      </p>
                      <p className="mt-1 text-sm leading-relaxed">{m.example}</p>
                    </div>
                  ) : null}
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
