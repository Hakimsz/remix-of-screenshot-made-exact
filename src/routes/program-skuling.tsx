import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpenCheck, Check, ExternalLink, Layers, LineChart, Minus, Users } from "lucide-react";

import { Mascot } from "@/components/mascot";
import { Panel } from "@/components/page-bits";
import { COUPON_STEPS, CopyCodeButton, CouponBox, NumberedSteps } from "@/components/skuling";
import { Button } from "@/components/ui/button";
import {
  SKULING_BENEFITS,
  SKULING_COMPARISON,
  SKULING_FEATURE_GROUPS,
  SKULING_PLANS,
} from "@/lib/skuling-data";
import { COUPON_CODE, SKULING_URL } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/program-skuling")({
  head: () => ({
    meta: [
      { title: "Program Intensif & Voucher Skuling — Diskon 10% | Sobat PTN" },
      {
        name: "description",
        content:
          "Paket SkulingPro (Freestyle, Xplain, Tryout IRT, Battle Pro). Pakai kode SKL-GASAMBIS untuk diskon 10% langganan.",
      },
      { property: "og:title", content: "Program Intensif & Voucher Skuling — Sobat PTN" },
      {
        property: "og:description",
        content: "Klaim diskon 10% langganan Skuling dengan kode SKL-GASAMBIS dalam 3 langkah.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgramSkulingPage,
});

const ICONS = { irt: LineChart, hots: Layers, pembahasan: BookOpenCheck } as const;
const COPY_LABEL = `Salin Kode ${COUPON_CODE} (Diskon 10%)`;

function Mark({ on }: { on: boolean }) {
  return on ? (
    <Check className="mx-auto size-5 text-primary" aria-label="Termasuk" />
  ) : (
    <Minus className="mx-auto size-5 text-muted-foreground/60" aria-label="Tidak termasuk" />
  );
}

function ActionButtons() {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
      <CopyCodeButton size="lg" label={COPY_LABEL} className="w-full sm:w-auto" />
      <Button asChild variant="secondary" size="lg" className="w-full rounded-full sm:w-auto">
        <a href={SKULING_URL} target="_blank" rel="noopener noreferrer">
          Buka skuling.id <ExternalLink />
        </a>
      </Button>
    </div>
  );
}

function ProgramSkulingPage() {
  const [filter, setFilter] = useState<"all" | "1 User" | "4 User">("all");
  const plans =
    filter === "all" ? SKULING_PLANS : SKULING_PLANS.filter((p) => p.users === filter);

  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-2xl bg-primary p-5 text-primary-foreground sm:p-8 md:pr-56">
        <Mascot
          decorative
          className="pointer-events-none absolute -bottom-12 right-6 hidden h-64 md:block"
        />
        <p className="inline-flex rounded-full bg-cta px-2.5 py-0.5 text-xs font-extrabold text-cta-foreground">
          PROMO KHUSUS SOBAT PTN · DISKON 10%
        </p>
        <h1 className="mt-3 text-2xl font-extrabold leading-tight sm:text-4xl">
          Program Intensif & Voucher Skuling
        </h1>
        <p className="mt-2 max-w-xl text-sm text-primary-foreground/85 sm:text-base">
          Taklukkan UTBK, TKA & Kedinasan dengan fitur SkulingPro. Hemat dengan kode{" "}
          <strong className="font-mono">{COUPON_CODE}</strong>.
        </p>
        <div className="mt-5">
          <ActionButtons />
        </div>
      </section>

      <section aria-label="Keuntungan berlangganan" className="grid gap-3 sm:grid-cols-3">
        {SKULING_BENEFITS.map((b) => {
          const Icon = ICONS[b.id];
          return (
            <div key={b.id} className="card-surface p-4 sm:p-5">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-accent text-primary">
                <Icon className="size-5" />
              </span>
              <h2 className="mt-3 text-base font-bold text-foreground">{b.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{b.desc}</p>
            </div>
          );
        })}
      </section>

      <Panel
        title="Pilih paket SkulingPro"
        desc="Satu akses untuk semua fitur Pro; harga & promo aktif mengikuti aplikasi/web Skuling."
        action={
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter kuota paket">
            {(["all", "1 User", "4 User"] as const).map((tab) => (
              <Button
                key={tab}
                type="button"
                size="sm"
                variant={filter === tab ? "default" : "outline"}
                className="rounded-full"
                onClick={() => setFilter(tab)}
              >
                {tab === "all" ? "Semua" : tab}
              </Button>
            ))}
          </div>
        }
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={cn(
                "flex flex-col rounded-2xl border p-5",
                plan.badge === "Rekomendasi"
                  ? "border-primary bg-accent/40 shadow-xs"
                  : "border-border bg-card",
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-extrabold text-primary">
                  SkulingPro
                </span>
                <div className="flex items-center gap-1.5">
                  {plan.badge ? (
                    <span className="rounded-full bg-cta px-2.5 py-0.5 text-[11px] font-extrabold text-cta-foreground">
                      {plan.badge}
                    </span>
                  ) : null}
                  <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                    <Users className="size-3" /> {plan.users}
                  </span>
                </div>
              </div>

              <h3 className="mt-3 text-base font-extrabold text-foreground">{plan.name}</h3>

              <div className="mt-2 flex flex-wrap items-baseline gap-2">
                {plan.originalPrice ? (
                  <span className="text-xs font-semibold text-muted-foreground line-through">
                    {plan.originalPrice}
                  </span>
                ) : null}
                <span className="text-2xl font-extrabold tabular-nums text-primary">
                  {plan.price}
                </span>
              </div>

              <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">
                {plan.subtitle}
              </p>
              <p className="mt-3 text-xs font-bold text-foreground">{plan.tagline}</p>

              <Button
                asChild
                className="mt-4 rounded-full"
                variant={plan.badge === "Rekomendasi" ? "cta" : "outline"}
              >
                <a href={SKULING_URL} target="_blank" rel="noopener noreferrer">
                  Pilih di Skuling <ExternalLink className="size-4" />
                </a>
              </Button>
            </article>
          ))}
        </div>
      </Panel>

      <Panel
        title="Rincian fitur cerdas SkulingPro"
        desc="Ringkasan fitur di seluruh paket berlangganan."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKULING_FEATURE_GROUPS.map((group) => (
            <div key={group.id} className="rounded-2xl border border-border bg-card p-4">
              <h3 className="text-sm font-extrabold text-primary">{group.title}</h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-foreground">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Panel>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Panel title="Paket Gratis vs Pro" desc="Gambaran umum; rincian terbaru ada di skuling.id.">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="py-2 pr-2 text-left font-semibold">Fitur</th>
                <th className="w-16 py-2 text-center font-semibold">Gratis</th>
                <th className="w-16 rounded-t-lg bg-cta/20 py-2 text-center font-extrabold text-primary">
                  Pro
                </th>
              </tr>
            </thead>
            <tbody>
              {SKULING_COMPARISON.map((row) => (
                <tr key={row.feature} className="border-b border-border last:border-0">
                  <td className="py-2.5 pr-2 text-foreground">{row.feature}</td>
                  <td className="py-2.5">
                    <Mark on={row.free} />
                  </td>
                  <td className="bg-cta/20 py-2.5">
                    <Mark on={row.pro} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        <Panel title="Klaim kupon dalam 3 langkah" desc="Kurang dari satu menit.">
          <div className="space-y-4">
            <CouponBox />
            <NumberedSteps steps={COUPON_STEPS} />
            <Link
              to="/artikel-info"
              search={{ baca: "review-skuling" }}
              className="inline-block text-sm font-semibold text-primary underline underline-offset-2"
            >
              Baca review jujur Skuling dulu
            </Link>
          </div>
        </Panel>
      </div>

      <section className="rounded-2xl border-2 border-cta bg-cta/20 p-5 sm:p-6">
        <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
          Siap mulai latihan serius?
        </h2>
        <p className="mb-4 mt-1 text-sm text-foreground sm:text-base">
          Salin kodenya sekarang, lalu tempel di kolom voucher saat pembayaran.
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <CopyCodeButton size="lg" label={COPY_LABEL} className="w-full sm:w-auto" />
          <Button asChild size="lg" className="w-full rounded-full sm:w-auto">
            <a href={SKULING_URL} target="_blank" rel="noopener noreferrer">
              Langsung ke skuling.id <ExternalLink />
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
