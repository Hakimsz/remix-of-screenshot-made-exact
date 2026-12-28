import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero, Panel, StatusPill, InfoNote } from "@/components/page-bits";
import { SchoolQuotaCTA } from "@/components/skuling";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { schoolQuota, type Accreditation } from "@/lib/calc";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/kuota-sekolah")({
  head: () => ({
    meta: [
      { title: "Cek Kuota Sekolah — Eligible SNBP | Sobat PTN" },
      {
        name: "description",
        content:
          "Simulasikan kuota eligible SNBP berdasarkan akreditasi, e-Rapor, jumlah siswa dan peringkat paralel.",
      },
      { property: "og:title", content: "Cek Kuota Sekolah — Sobat PTN" },
      {
        property: "og:description",
        content: "Hitung estimasi kursi eligible dan cek posisi peringkatmu.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SchoolQuotaPage,
});

const ACCREDITATIONS: { value: Accreditation; label: string }[] = [
  { value: "A", label: "A" },
  { value: "B", label: "B" },
  { value: "C", label: "C / Lainnya" },
];

const NEXT_LINKS = [
  {
    to: "/analisis-ptn",
    tab: "snbp",
    emoji: "🧮",
    title: "Analisis SNBP",
    desc: "Peluang di pilihan prodi dari rapor dan prestasi.",
  },
  {
    to: "/analisis-ptn",
    tab: "snbt",
    emoji: "📝",
    title: "Analisis SNBT",
    desc: "Bandingkan skor tryout dengan target prodi.",
  },
  {
    to: "/rasionalisasi-tka",
    tab: null,
    emoji: "📐",
    title: "Cek TKA & Rapor",
    desc: "Lihat apakah rapormu selaras dengan skor TKA.",
  },
] as const;

function Step({ n, children }: { n: number; children: string }) {
  return (
    <span className="flex items-center gap-2 text-base font-bold text-foreground sm:text-lg">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-primary-foreground">
        {n}
      </span>
      {children}
    </span>
  );
}

function SchoolQuotaPage() {
  const [accreditation, setAccreditation] = useState<Accreditation>("A");
  const [eRapor, setERapor] = useState(false);
  const [total, setTotal] = useState("");
  const [rank, setRank] = useState("");
  const result = schoolQuota(
    accreditation,
    eRapor,
    total === "" ? null : Number(total),
    rank === "" ? null : Number(rank),
  );
  const ranking = result.ranking;
  const totalNum = Number(total);
  const rankNum = Number(rank);
  const quotaPct =
    result.seats !== null && totalNum > 0
      ? Math.min(100, Math.max(0, (result.seats / totalNum) * 100))
      : result.percent;
  const rankPct =
    ranking && totalNum > 0 ? Math.min(98, Math.max(2, (rankNum / totalNum) * 100)) : 0;

  return (
    <div className="tone-emerald space-y-5">
      <PageHero
        tone="emerald"
        eyebrow="Gratis · tanpa daftar"
        title="Cek Kuota Sekolah"
        highlight="SNBP 2027"
        desc="Lihat perkiraan jumlah siswa eligible di sekolahmu, lalu cek apakah peringkatmu masuk kuota."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="card-surface space-y-5 p-4 sm:p-5">
          <Step n={1}>Data sekolahmu</Step>

          <div className="space-y-2">
            <p id="accreditation-label" className="text-sm font-semibold">
              Akreditasi sekolah
            </p>
            <div
              role="radiogroup"
              aria-labelledby="accreditation-label"
              className="grid grid-cols-3 gap-2"
            >
              {ACCREDITATIONS.map((a) => {
                const active = accreditation === a.value;
                return (
                  <button
                    key={a.value}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setAccreditation(a.value)}
                    className={cn(
                      "cursor-pointer rounded-2xl border p-3 text-center transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                      active
                        ? "border-primary bg-primary text-primary-foreground shadow-xs"
                        : "border-border bg-card hover:bg-accent",
                    )}
                  >
                    <span className="block text-sm font-extrabold">{a.label}</span>
                    <span
                      className={cn(
                        "block text-xs",
                        active ? "opacity-85" : "text-muted-foreground",
                      )}
                    >
                      kuota {schoolQuota(a.value, false, null, null).percent}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <label
            htmlFor="e-rapor"
            className="tone-soft flex cursor-pointer items-center justify-between gap-3 rounded-2xl border p-3"
          >
            <span className="min-w-0">
              <span className="block text-sm font-semibold">Sekolah memakai e-Rapor</span>
              <span className="block text-xs text-muted-foreground">
                Sekolah dengan e-Rapor mendapat tambahan kuota.
              </span>
            </span>
            <Switch id="e-rapor" checked={eRapor} onCheckedChange={setERapor} />
          </label>

          <div className="space-y-2">
            <label htmlFor="total-students" className="text-sm font-semibold">
              Jumlah siswa kelas 12
            </label>
            <Input
              id="total-students"
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              placeholder="Contoh: 200"
              value={total}
              onChange={(e) => setTotal(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Boleh per jurusan/peminatan kalau itu dasar pemeringkatan di sekolahmu.
            </p>
            {total !== "" && result.seats === null && (
              <p className="text-xs text-destructive" role="alert">
                Masukkan jumlah siswa berupa bilangan bulat positif.
              </p>
            )}
          </div>
        </section>

        <section className="hero-surface relative overflow-hidden rounded-3xl p-5 shadow-card sm:p-6">
          <p className="text-[11px] font-extrabold uppercase tracking-wide opacity-85">
            Perkiraan kuota sekolahmu
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-card p-4 text-foreground">
              <p className="text-xs font-semibold text-muted-foreground">Persentase kuota</p>
              <p className="mt-1 text-4xl font-extrabold tabular-nums tone-text">
                {result.percent}%
              </p>
            </div>
            <div className="rounded-2xl bg-card p-4 text-foreground">
              <p className="text-xs font-semibold text-muted-foreground">Siswa eligible</p>
              <p
                className="mt-1 text-4xl font-extrabold tabular-nums tone-text"
                data-testid="quota-seats"
              >
                {result.seats ?? "—"}
              </p>
            </div>
          </div>
          <p className="mt-4 rounded-2xl bg-card/15 p-3 text-sm leading-relaxed">
            {result.seats !== null ? (
              <>
                Kalau peringkatmu di angkatan ada di <strong>1–{result.seats}</strong> dari{" "}
                {totalNum} siswa, kamu kemungkinan termasuk siswa eligible.
              </>
            ) : (
              "Isi jumlah siswa kelas 12 untuk melihat perkiraan jumlah siswa eligible."
            )}
          </p>
        </section>
      </div>

      <section className="card-surface space-y-4 p-4 sm:p-5" aria-live="polite">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-center">
          <div className="min-w-0">
            <Step n={2}>Apakah peringkatmu masuk kuota?</Step>
            <p className="mt-1 text-sm text-muted-foreground">
              Isi peringkat paralelmu di angkatan. Tanyakan ke guru BK kalau belum tahu.
            </p>
          </div>
          <div>
            <label htmlFor="student-rank" className="sr-only">
              Peringkat paralel saat ini
            </label>
            <Input
              id="student-rank"
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              placeholder="Contoh: 35"
              className="h-11 text-base font-bold"
              value={rank}
              onChange={(e) => setRank(e.target.value)}
            />
          </div>
        </div>
        {rank !== "" && result.seats !== null && !ranking && (
          <p className="text-xs text-destructive" role="alert">
            Peringkat harus bilangan bulat dari 1 sampai jumlah siswa.
          </p>
        )}

        {ranking ? (
          <div
            className={cn(
              "rounded-2xl border p-4 sm:p-5",
              ranking.eligible
                ? "border-success/40 bg-success/10"
                : "border-warning/60 bg-warning/15",
            )}
          >
            <div className="flex flex-wrap items-center gap-2">
              <StatusPill
                kind={ranking.eligible ? "good" : "warn"}
                className="px-3 py-1 text-sm"
                testId="quota-status"
              >
                {ranking.eligible ? "ELIGIBLE ✅" : "BELUM ELIGIBLE ⚠️"}
              </StatusPill>
              {ranking.nearLimit ? <StatusPill kind="warn">⚡ Mepet batas</StatusPill> : null}
            </div>
            <p className="mt-2 text-sm font-semibold text-foreground">
              {ranking.eligible
                ? ranking.gap === 0
                  ? "Peringkatmu tepat di batas kuota."
                  : `Peringkatmu ${ranking.gap} posisi di atas batas kuota.`
                : `Naik ${-ranking.gap} peringkat lagi untuk mencapai batas kuota.`}
            </p>

            <div className="mt-5">
              <div className="relative h-4 rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-success/70"
                  style={{ width: `${quotaPct}%` }}
                />
                <span
                  aria-hidden
                  className="absolute -top-1 h-6 w-0.5 bg-success-ink"
                  style={{ left: `${quotaPct}%` }}
                />
                <span
                  className={cn(
                    "absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card shadow-sm",
                    ranking.eligible ? "bg-success-ink" : "bg-destructive",
                  )}
                  style={{ left: `${rankPct}%` }}
                  title={`Posisimu: #${rankNum}`}
                />
              </div>
              <div className="mt-2 flex justify-between gap-2 text-[11px] font-bold text-muted-foreground">
                <span>Peringkat 1</span>
                <span className="text-success-ink">Batas kuota: #{result.seats}</span>
                <span>#{totalNum}</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Titik = posisimu (<strong>#{rankNum}</strong>). Area hijau = peringkat yang masuk
                kuota.
              </p>
            </div>
            {ranking.nearLimit && (
              <p className="mt-3 text-sm font-semibold text-warning-ink">
                Jaga konsistensi rapor dan siapkan SNBT juga.
              </p>
            )}
          </div>
        ) : null}
      </section>

      {ranking && (!ranking.eligible || ranking.nearLimit) && <SchoolQuotaCTA />}

      <Panel
        title="Yuk, lanjut cek peluangmu"
        desc="Kuota sekolah baru langkah pertama. Lanjutkan dengan analisis berikut."
        className="tone-amber tone-soft"
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {NEXT_LINKS.map((l) => (
            <Link
              key={l.title}
              to={l.to}
              {...(l.tab ? { search: { tab: l.tab } } : {})}
              className="card-surface card-lift flex gap-3 p-3.5"
            >
              <span aria-hidden className="text-2xl">
                {l.emoji}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold text-foreground">{l.title} →</span>
                <span className="block text-xs text-muted-foreground">{l.desc}</span>
              </span>
            </Link>
          ))}
        </div>
        <Button asChild variant="link" className="mt-3 h-auto p-0 font-bold">
          <Link to="/snbp">Pantau nilai rapor di SNBP Tracker →</Link>
        </Button>
      </Panel>

      <InfoNote>
        <strong>Simulasi, bukan penetapan resmi.</strong> Status eligible tidak berarti lolos SNBP.
        Pastikan kuota, jumlah siswa, dan pemeringkatan ke pihak sekolah.
      </InfoNote>
    </div>
  );
}
