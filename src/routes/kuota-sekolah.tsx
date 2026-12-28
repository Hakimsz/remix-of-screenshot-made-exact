import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, CheckCircle2, School, ShieldAlert } from "lucide-react";

import { InfoNote, PageHero, Panel, StatusPill } from "@/components/page-bits";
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
          "Simulasikan kuota eligible SNBP berdasarkan akreditasi, e-Rapor, jumlah siswa, dan peringkat paralel.",
      },
      { property: "og:title", content: "Cek Kuota Sekolah — Sobat PTN" },
      {
        property: "og:description",
        content: "Hitung estimasi kursi eligible dan cek posisi peringkatmu terhadap batas kuota.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SchoolQuotaPage,
});

const ACCREDITATIONS: { value: Accreditation; label: string; quotaLabel: string }[] = [
  { value: "A", label: "A", quotaLabel: "40%" },
  { value: "B", label: "B", quotaLabel: "30%" },
  { value: "C", label: "C / Lainnya", quotaLabel: "20%" },
];

const NEXT_LINKS = [
  {
    to: "/analisis-ptn" as const,
    tab: "snbp" as const,
    emoji: "🧮",
    title: "Analisis SNBP",
    desc: "Cek peluang pilihan prodi dari nilai rapor dan konteks sekolahmu.",
  },
  {
    to: "/analisis-ptn" as const,
    tab: "snbt" as const,
    emoji: "📈",
    title: "Analisis SNBT",
    desc: "Bandingkan skor tryout terakhirmu terhadap target kampus impian.",
  },
  {
    to: "/rasionalisasi-tka" as const,
    tab: null,
    emoji: "📐",
    title: "Rasionalisasi TKA",
    desc: "Pastikan nilai rapormu selaras dengan skor TKA skala 0–800.",
  },
];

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
    ranking && totalNum > 0 ? Math.min(97, Math.max(3, (rankNum / totalNum) * 100)) : 0;

  const statusMeta = !ranking
    ? null
    : ranking.nearLimit
      ? {
          label: "Mepet",
          desc:
            ranking.gap === 0
              ? "Peringkatmu tepat di batas akhir kuota. Jaga konsistensi nilai dan siapkan cadangan SNBT."
              : `Peringkatmu hanya ${ranking.gap} posisi di atas batas kuota. Tetap waspada dan siapkan SNBT.`,
          badgeClass: "bg-amber-300 text-amber-950",
          icon: AlertTriangle,
        }
      : ranking.eligible
        ? {
            label: "Eligible",
            desc: `Peringkatmu berada ${ranking.gap} posisi di atas batas kuota sekolah.`,
            badgeClass: "bg-emerald-300 text-emerald-950",
            icon: CheckCircle2,
          }
        : {
            label: "Di Luar Kuota",
            desc: `Perlu naik ${-ranking.gap} peringkat lagi untuk masuk batas kuota sekolah.`,
            badgeClass: "bg-rose-200 text-rose-950",
            icon: ShieldAlert,
          };

  return (
    <div className="tone-blue space-y-5">
      <PageHero
        tone="blue"
        eyebrow="Gratis · Tanpa Daftar"
        title="Cek Kuota Sekolah"
        highlight="SNBP 2027"
        desc="Masukkan profil sekolah dan peringkat paralelmu untuk langsung melihat kursi tersedia serta posisi kamu terhadap batas kuota."
      />

      {/* 2 kolom di desktop, 1 kolom di HP */}
      <div className="grid gap-5 lg:grid-cols-2 lg:items-stretch">
        {/* Kiri: Kartu form input */}
        <section className="card-surface flex flex-col justify-between space-y-5 p-5 sm:p-6">
          <div className="space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                <School className="size-5" />
              </span>
              <div>
                <h2 className="text-base font-extrabold text-foreground sm:text-lg">
                  Data sekolah & peringkat
                </h2>
                <p className="text-xs text-muted-foreground">
                  Lengkapi empat data di bawah — hasil langsung diperbarui.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <p id="accreditation-label" className="text-sm font-bold text-foreground">
                Akreditasi sekolah
              </p>
              <div
                role="radiogroup"
                aria-labelledby="accreditation-label"
                className="grid grid-cols-3 gap-2.5"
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
                        "cursor-pointer rounded-2xl border p-3 text-center transition-all focus-visible:outline-2 focus-visible:outline-ring",
                        active
                          ? "border-[#1E3A8A] bg-[#1E3A8A] text-white shadow-sm"
                          : "border-border bg-card hover:border-[#2563EB]/40 hover:bg-blue-50/50",
                      )}
                    >
                      <span className="block text-sm font-extrabold">{a.label}</span>
                      <span
                        className={cn(
                          "block text-xs font-semibold",
                          active ? "text-amber-300" : "text-muted-foreground",
                        )}
                      >
                        kuota {a.quotaLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <label
              htmlFor="e-rapor"
              className={cn(
                "flex cursor-pointer items-center justify-between gap-3 rounded-2xl border p-3.5 transition-colors",
                eRapor
                  ? "border-amber-300 bg-amber-50/70"
                  : "border-border bg-muted/30 hover:bg-muted/50",
              )}
            >
              <div className="min-w-0">
                <span className="flex flex-wrap items-center gap-2 text-sm font-bold text-foreground">
                  Sekolah memakai e-Rapor
                  <StatusPill kind="warn">+5%</StatusPill>
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  Tambahan persentase kuota untuk sekolah pengguna e-Rapor.
                </span>
              </div>
              <Switch id="e-rapor" checked={eRapor} onCheckedChange={setERapor} />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="total-students" className="text-sm font-bold text-foreground">
                  Total siswa satu angkatan
                </label>
                <Input
                  id="total-students"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  placeholder="Contoh: 200"
                  className="h-11 text-base font-bold tabular-nums"
                  value={total}
                  onChange={(e) => setTotal(e.target.value)}
                />
                {total !== "" && result.seats === null && (
                  <p className="text-xs font-semibold text-destructive" role="alert">
                    Masukkan bilangan bulat positif.
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="student-rank" className="text-sm font-bold text-foreground">
                  Peringkat paralel kamu
                </label>
                <Input
                  id="student-rank"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  placeholder="Contoh: 35"
                  className="h-11 text-base font-bold tabular-nums"
                  value={rank}
                  onChange={(e) => setRank(e.target.value)}
                />
                {rank !== "" && result.seats !== null && !ranking && (
                  <p className="text-xs font-semibold text-destructive" role="alert">
                    Isi angka 1 sampai {totalNum}.
                  </p>
                )}
              </div>
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            Catatan: jika pemeringkatan sekolahmu dilakukan per jurusan/peminatan, masukkan jumlah
            siswa pada kelompok tersebut.
          </p>
        </section>

        {/* Kanan: Kartu hasil utama */}
        <section
          className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E3A8A] via-[#2563EB] to-[#1D4ED8] p-5 text-white shadow-card sm:p-6"
          aria-live="polite"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-14 -top-16 size-48 rounded-full bg-white/10"
          />
          <div className="relative space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-sky-100">
                  Hasil simulasi kuota
                </p>
                <p className="text-xs text-sky-100/85">
                  Akreditasi {accreditation}
                  {eRapor ? " · e-Rapor aktif" : ""}
                </p>
              </div>
              {statusMeta ? (
                <span
                  data-testid="quota-status"
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-extrabold shadow-sm",
                    statusMeta.badgeClass,
                  )}
                >
                  <statusMeta.icon className="size-4" />
                  {statusMeta.label}
                </span>
              ) : (
                <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">
                  Menunggu peringkat
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white p-4 text-foreground shadow-xs">
                <p className="text-xs font-semibold text-muted-foreground">Kursi tersedia</p>
                <p
                  className="mt-1 text-4xl font-extrabold tabular-nums text-[#1E3A8A]"
                  data-testid="quota-seats"
                >
                  {result.seats ?? "—"}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {result.seats !== null ? `dari ${totalNum} siswa` : "Isi total siswa"}
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4 text-foreground shadow-xs">
                <p className="text-xs font-semibold text-muted-foreground">Persentase kuota</p>
                <p className="mt-1 text-4xl font-extrabold tabular-nums text-[#2563EB]">
                  {result.percent}%
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {eRapor ? "Termasuk tambahan e-Rapor" : "Standar akreditasi"}
                </p>
              </div>
            </div>

            {/* Visual bar posisi peringkat vs batas kuota */}
            <div className="rounded-2xl bg-white/12 p-4 backdrop-blur-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <span className="text-sky-100">Posisi peringkat vs batas kuota</span>
                {ranking ? (
                  <span className="rounded-full bg-amber-300 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-950">
                    Kamu #{rankNum}
                  </span>
                ) : null}
              </div>

              <div className="relative mt-4 h-4 rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-emerald-300/90 transition-all"
                  style={{ width: `${quotaPct}%` }}
                />
                <span
                  aria-hidden
                  className="absolute -top-1.5 h-7 w-0.5 bg-white shadow-xs"
                  style={{ left: `${quotaPct}%` }}
                />
                {ranking ? (
                  <span
                    className={cn(
                      "absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#1E3A8A] shadow-md transition-all",
                      ranking.nearLimit
                        ? "bg-amber-300"
                        : ranking.eligible
                          ? "bg-emerald-300"
                          : "bg-rose-400",
                    )}
                    style={{ left: `${rankPct}%` }}
                    title={`Posisi peringkatmu: #${rankNum}`}
                  />
                ) : null}
              </div>

              <div className="mt-2 flex justify-between gap-2 text-[11px] font-semibold text-sky-100">
                <span>#1</span>
                <span className="font-bold text-amber-300">
                  {result.seats !== null ? `Batas: #${result.seats}` : `Batas: ${result.percent}%`}
                </span>
                <span>{result.seats !== null ? `#${totalNum}` : "100%"}</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-white/95">
                {statusMeta
                  ? statusMeta.desc
                  : result.seats !== null
                    ? `Peringkat 1–${result.seats} dari ${totalNum} siswa berada dalam area kuota. Isi peringkat paralelmu di sebelah kiri untuk cek status.`
                    : "Isi total siswa satu angkatan dan peringkat paralelmu untuk melihat posisi pada bar kuota."}
              </p>
            </div>
          </div>

          <div className="relative mt-5 flex flex-wrap gap-2">
            <Button asChild variant="cta" size="sm" className="rounded-full font-bold">
              <Link to="/analisis-ptn" search={{ tab: "snbp" }}>
                Hitung Peluang SNBP <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="rounded-full border-white/35 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              <Link to="/rasionalisasi-tka">Cek TKA & Rapor</Link>
            </Button>
          </div>
        </section>
      </div>

      {ranking && (!ranking.eligible || ranking.nearLimit) && <SchoolQuotaCTA />}

      <Panel
        title="Langkah berikutnya setelah cek kuota"
        desc="Kuota sekolah adalah langkah awal. Lanjutkan ke halaman berikut untuk mematangkan pilihanmu."
        className="border-amber-200/80 bg-gradient-to-r from-amber-50/70 via-white to-blue-50/60"
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {NEXT_LINKS.map((l) => (
            <Link
              key={l.title}
              to={l.to}
              {...(l.tab ? { search: { tab: l.tab } } : {})}
              className="card-surface card-lift flex gap-3 p-4"
            >
              <span aria-hidden className="text-2xl">
                {l.emoji}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold text-[#1E3A8A]">{l.title} →</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{l.desc}</span>
              </span>
            </Link>
          ))}
        </div>
      </Panel>

      <InfoNote>
        <strong>Simulasi, bukan penetapan resmi.</strong> Status eligible tidak menjamin lolos SNBP.
        Selalu konfirmasi kuota, jumlah siswa, dan pemeringkatan resmi ke guru BK / pihak sekolah.
      </InfoNote>
    </div>
  );
}
