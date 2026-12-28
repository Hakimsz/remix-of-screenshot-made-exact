import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2, Sparkles, TicketPercent } from "lucide-react";

import { Mascot } from "@/components/mascot";
import { PageHeader, Panel } from "@/components/page-bits";
import { CopyCodeButton, SkulingCode } from "@/components/skuling";
import { Button } from "@/components/ui/button";
import { SKULING_URL } from "@/lib/types";

export const Route = createFileRoute("/tryout-mini")({
  head: () => ({
    meta: [
      { title: "Tryout UTBK — Skuling | Sobat PTN" },
      {
        name: "description",
        content:
          "Simulasi dan tryout UTBK SNBT 7 subtes dengan sistem IRT langsung di aplikasi/web Skuling. Gunakan kode SKL-GASAMBIS untuk diskon 10%.",
      },
      { property: "og:title", content: "Tryout UTBK — Skuling | Sobat PTN" },
      {
        property: "og:description",
        content:
          "Akses tryout UTBK SNBT 7 subtes di Skuling dengan diskon 10% pakai kode SKL-GASAMBIS.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TryoutMiniPage,
});

function TryoutMiniPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        tone="violet"
        title="🚀 Tryout UTBK"
        desc="Simulasi tryout 7 subtes SNBT diarahkan langsung ke platform Skuling."
      />

      <section className="card-surface overflow-hidden p-5 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
          <Mascot className="h-28 w-28 sm:h-36 sm:w-36" />
          <div className="min-w-0 space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-900">
              <TicketPercent className="size-3.5" /> Partner Resmi · Diskon 10%
            </span>
            <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
              Lanjut Tryout UTBK di Aplikasi / Web Skuling
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Daripada simulasi singkat terpisah, kamu bisa langsung latihan tryout 7 subtes dengan
              bank soal HOTS dan evaluasi skor di <strong>Skuling</strong>. Pakai kode{" "}
              <SkulingCode /> saat checkout untuk potongan 10%.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Button asChild variant="cta" size="lg" className="rounded-full font-bold">
                <a href={SKULING_URL} target="_blank" rel="noopener noreferrer">
                  Buka Skuling Sekarang <ArrowUpRight className="size-4" />
                </a>
              </Button>
              <CopyCodeButton label="Salin Kode SKL-GASAMBIS" />
            </div>
          </div>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            [
              "📝 7 Subtes Lengkap",
              "PU, PPU, PBM, PK, LIP, LBE, dan PM dengan format latihan terarah.",
            ],
            [
              "📊 Evaluasi Progres",
              "Pantau kelemahan per subtes lalu catat hasilnya di SNBT Tracker.",
            ],
            ["🎁 Voucher 10%", "Gunakan kode SKL-GASAMBIS untuk hemat biaya program & tryout."],
          ].map(([title, desc]) => (
            <li key={title} className="rounded-2xl border border-border bg-muted/50 p-4">
              <p className="font-extrabold text-primary">{title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <Panel
        title="Setelah selesai tryout di Skuling"
        desc="Pindahkan hasil skormu ke Sobat PTN agar gap ke kampus impian tetap terpantau."
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
            <CheckCircle2 className="size-5 shrink-0 text-emerald-600" />
            <span>
              Estimasi skor terakhir acuan: <strong data-testid="mini-score">0</strong> (isi skor
              aslimu di SNBT Tracker).
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild className="rounded-full">
              <Link to="/snbt">
                <Sparkles className="size-4" /> Catat di SNBT Tracker
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <Link to="/program-skuling">Lihat Program Skuling</Link>
            </Button>
          </div>
        </div>
      </Panel>
    </div>
  );
}
