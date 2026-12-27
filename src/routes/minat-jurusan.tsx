import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, Check, GraduationCap } from "lucide-react";
import { toast } from "sonner";
import { PageHeader, Panel, EmptyState } from "@/components/page-bits";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { RIASEC_TYPES, type RiasecType } from "@/lib/types";
import {
  INTEREST_TYPES,
  INTEREST_QUESTIONS,
  INTEREST_OPTIONS,
  interestRecommendations,
  type InterestMajor,
} from "@/lib/interest-data";
import { riasecResult } from "@/lib/calc";
import { newId, useStore } from "@/lib/store";
import { CAMPUS_DISCLAIMER } from "@/lib/campus-data";

export const Route = createFileRoute("/minat-jurusan")({
  head: () => ({
    meta: [
      { title: "Tes Minat Jurusan ±5 Menit — Sobat PTN" },
      {
        name: "description",
        content:
          "Kenali minatmu melalui 10 pertanyaan RIASEC sederhana dan temukan jurusan serta prospek karier yang cocok.",
      },
      { property: "og:title", content: "Tes Minat Jurusan — Sobat PTN" },
      {
        property: "og:description",
        content: "Tes minat singkat, rekomendasi jurusan, dan simpan langsung ke target kampus.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InterestPage,
});

const RIASEC_EMOJI: Record<RiasecType, string> = {
  R: "🛠️",
  I: "🔬",
  A: "🎨",
  S: "🤝",
  E: "🚀",
  C: "📊",
};

function InterestPage() {
  const { data, update } = useStore();
  const [testing, setTesting] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(RiasecType | null)[]>(Array(10).fill(null));
  const result = data.interestTest;
  const answered = answers.filter((a) => a !== null).length;

  const start = () => {
    setAnswers(Array(10).fill(null));
    setStep(0);
    setTesting(true);
  };

  const finish = () => {
    if (answered !== 10) return;
    const calculated = riasecResult(answers);
    update((d) => ({
      ...d,
      interestTest: {
        takenAt: new Date().toISOString(),
        top: calculated.top,
        scores: calculated.scores,
      },
    }));
    setTesting(false);
    toast.success("Hasil tes minat tersimpan di browser");
  };

  const saveTarget = (r: InterestMajor) => {
    const campus = `${r.campus.name} (${r.campus.short})`;
    const id = newId();
    update((d) => {
      if (d.targets.some((t) => t.campus === campus && t.major === r.major.name)) return d;
      return {
        ...d,
        targets: [
          ...d.targets,
          {
            id,
            campus,
            major: r.major.name,
            type: r.campus.type,
            snbt: r.major.snbt,
            rapor: r.major.rapor,
          },
        ],
        primaryTargetId: d.primaryTargetId ?? id,
      };
    });
    toast.success(`${r.major.name} masuk Target Kampus`);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        tone="amber"
        title="🧭 Tes Minat Jurusan"
        desc="±5 menit • 10 pertanyaan • Kenali minat & gaya belajarmu."
      />
      <div className="rounded-2xl border border-highlight/30 bg-highlight/10 p-4 text-sm text-primary">
        <strong>Eksplorasi minat, bukan tes psikologi baku.</strong> RIASEC sederhana ini tidak
        menentukan kemampuan atau masa depanmu. Jawab yang paling kamu sukai, bukan yang dianggap
        paling keren. Hasil terakhir tersimpan di browser dan ikut backup JSON.
      </div>

      {testing ? (
        <Panel
          title={`Pertanyaan ${step + 1} dari 10`}
          desc={`${answered} dari 10 pertanyaan terjawab`}
        >
          <Progress value={answered * 10} aria-label="Progres tes minat" className="mb-6" />
          <h2 className="mb-5 text-lg font-extrabold text-primary">{INTEREST_QUESTIONS[step]}</h2>
          <RadioGroup
            aria-label={`Jawaban pertanyaan ${step + 1}`}
            value={answers[step] ?? ""}
            onValueChange={(v) => {
              if (RIASEC_TYPES.some((t) => t === v))
                setAnswers((a) => a.map((old, i) => (i === step ? (v as RiasecType) : old)));
            }}
            className="grid gap-3 sm:grid-cols-2"
          >
            {RIASEC_TYPES.map((t) => (
              <label
                key={t}
                htmlFor={`answer-${t}`}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-card p-4 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-accent"
              >
                <RadioGroupItem id={`answer-${t}`} value={t} className="mt-0.5 shrink-0" />
                <span className="text-sm font-medium">
                  <span className="mr-1.5" aria-hidden="true">
                    {RIASEC_EMOJI[t]}
                  </span>
                  {INTEREST_OPTIONS[t][step]}
                </span>
              </label>
            ))}
          </RadioGroup>
          <div className="mt-6 flex flex-wrap justify-between gap-3">
            <Button variant="outline" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
              Sebelumnya
            </Button>
            {step < 9 ? (
              <Button disabled={!answers[step]} onClick={() => setStep((s) => s + 1)}>
                Selanjutnya
              </Button>
            ) : (
              <Button variant="cta" disabled={answered !== 10} onClick={finish}>
                Lihat Hasil Tes
              </Button>
            )}
          </div>
          <Button
            variant="ghost"
            className="mt-3 text-muted-foreground"
            onClick={() => setTesting(false)}
          >
            Batalkan tes
          </Button>
          <p className="mt-2 text-xs text-muted-foreground">
            Hasil lama tidak diganti sampai kamu menyelesaikan tes baru. Jawaban belum selesai tidak
            disimpan.
          </p>
        </Panel>
      ) : result ? (
        <>
          <Panel
            title="✨ Hasil tes terakhir"
            action={
              <Button variant="outline" size="sm" onClick={start}>
                Tes Ulang
              </Button>
            }
          >
            <div className="rounded-2xl bg-hero p-5 text-primary-foreground">
              <p className="text-xs font-semibold">Tipe Minat Utama</p>
              <h2 className="mt-2 flex items-center gap-2.5 text-2xl font-extrabold">
                <span className="text-3xl" aria-hidden="true">
                  {RIASEC_EMOJI[result.top]}
                </span>
                <span>{INTEREST_TYPES[result.top].name}</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed">{INTEREST_TYPES[result.top].desc}</p>
              <p className="mt-3 text-xs opacity-80">
                Diisi {new Date(result.takenAt).toLocaleDateString("id-ID")}
              </p>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {RIASEC_TYPES.map((t) => (
                <div key={t} className="rounded-xl border border-border p-3">
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-bold">
                    <span className="text-base" aria-hidden="true">
                      {RIASEC_EMOJI[t]}
                    </span>
                    <span>
                      {INTEREST_TYPES[t].name} · {result.scores[t]}/10
                    </span>
                  </p>
                  <Progress value={result.scores[t] * 10} aria-label={`Skor minat ${t}`} />
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Satu jawaban = satu poin minat. Skor tertinggi menjadi tipe utama; jika seri,
              urutannya R–I–A–S–E–C. Periksa juga tipe lain yang tinggi.
            </p>
          </Panel>
          <Panel
            title="🎓 Rekomendasi jurusan & prospek karier"
            desc="Empat bidang untuk dieksplorasi, dengan contoh kampus dari katalog. Bukan jaminan kerja atau kecocokan mutlak."
          >
            <div className="grid gap-4 md:grid-cols-2">
              {interestRecommendations(result.top).map((r) => {
                const added = data.targets.some(
                  (t) =>
                    t.campus === `${r.campus.name} (${r.campus.short})` && t.major === r.major.name,
                );
                return (
                  <div
                    key={`${r.campus.id}:${r.major.name}`}
                    className="flex flex-col rounded-2xl border border-border p-4"
                  >
                    <div className="mb-3 flex items-center gap-2">
                      <span className="text-2xl" aria-hidden="true">
                        {RIASEC_EMOJI[result.top]}
                      </span>
                      <GraduationCap className="size-5 text-primary" />
                    </div>
                    <h3 className="text-base font-bold">{r.major.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {r.campus.name} ({r.campus.short}) · {r.campus.type}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed">
                      <strong>Prospek:</strong> {r.career}
                    </p>
                    <p className="my-3 text-xs text-muted-foreground">
                      Estimasi SNBT {r.major.snbt} · Rapor {r.major.rapor}
                      {r.campus.type === "PTS" && " · bukan syarat UTBK/SNBT; patokan latihan saja"}
                    </p>
                    <Button
                      variant={added ? "outline" : "cta"}
                      disabled={added}
                      onClick={() => saveTarget(r)}
                    >
                      {added ? (
                        <>
                          <Check /> Tersimpan di Target
                        </>
                      ) : (
                        "Simpan ke Target Kampus"
                      )}
                    </Button>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              {CAMPUS_DISCLAIMER} Contoh kampus dipilih dari katalog, bukan peringkat rekomendasi.
              Bandingkan kurikulum, syarat, biaya dan lokasi sebelum memilih.
            </p>
            <Link
              to="/target"
              className="mt-4 inline-block text-sm font-bold text-primary underline"
            >
              Lihat Target Kampus saya
            </Link>
          </Panel>
        </>
      ) : (
        <Panel>
          <EmptyState
            icon={<Compass />}
            title="Temukan jurusan yang bikin kamu semangat"
            desc="Pilih satu jawaban di setiap pertanyaan. Tidak ada jawaban benar atau salah; kamu bisa meninjau jawaban sebelum selesai."
            action={
              <Button variant="cta" size="lg" className="rounded-full" onClick={start}>
                Mulai Tes Minat
              </Button>
            }
          />
        </Panel>
      )}
    </div>
  );
}
