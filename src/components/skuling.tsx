import { useEffect, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Check, Copy, ExternalLink, TicketPercent } from "lucide-react";

import { Mascot, MascotAvatar } from "@/components/mascot";
import { Button, type ButtonProps } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { COUPON_CODE, SKULING_URL } from "@/lib/types";
import { cn } from "@/lib/utils";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const el = document.createElement("textarea");
    el.value = text;
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const copied = document.execCommand("copy");
    el.remove();
    if (!copied) throw new Error("Salin otomatis tidak didukung");
  }
}

export function CopyCodeButton({
  label = "Salin Kode",
  variant = "cta",
  size = "sm",
  className,
}: {
  label?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={cn("rounded-full", className)}
      aria-live="polite"
      onClick={async () => {
        try {
          await copyText(COUPON_CODE);
        } catch {
          toast.error(`Salin otomatis gagal. Salin manual: ${COUPON_CODE}`);
          return;
        }
        setCopied(true);
        if (timer.current) window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopied(false), 2000);
      }}
    >
      {copied ? (
        <>
          <Check /> Tersalin! ✅
        </>
      ) : (
        <>
          <Copy /> {label}
        </>
      )}
    </Button>
  );
}

function CodeChip({ className }: { className?: string }) {
  return (
    <code
      className={cn(
        "whitespace-nowrap rounded-md border border-dashed border-primary/40 bg-card px-1.5 py-0.5 font-mono text-[0.85em] font-bold text-primary",
        className,
      )}
    >
      {COUPON_CODE}
    </code>
  );
}

const STEPS = [
  "Salin kode voucher di atas.",
  "Buka skuling.id, pilih paket langganan yang kamu mau.",
  "Tempel kode di kolom voucher saat pembayaran — harga langsung terpotong 10%.",
];

export function VoucherButton() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="cta" size="sm" className="rounded-full px-3 sm:px-4">
          <TicketPercent />
          <span className="sm:hidden">Voucher 10%</span>
          <span className="hidden sm:inline">Voucher Skuling 10%</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl">Diskon 10% langganan Skuling</DialogTitle>
          <DialogDescription>
            Khusus Sobat PTN: pakai kode ini untuk latihan soal & tryout di Skuling.
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-primary/40 bg-accent p-4">
          <span className="min-w-0 truncate font-mono text-xl font-extrabold tracking-wide text-primary">
            {COUPON_CODE}
          </span>
          <CopyCodeButton size="default" className="shrink-0" />
        </div>
        <ol className="space-y-2.5 text-sm">
          {STEPS.map((step, i) => (
            <li key={step} className="flex gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {i + 1}
              </span>
              <span className="pt-0.5 text-foreground">{step}</span>
            </li>
          ))}
        </ol>
        <Button asChild size="lg" className="rounded-full">
          <a href={SKULING_URL} target="_blank" rel="noopener noreferrer">
            Buka skuling.id <ExternalLink />
          </a>
        </Button>
      </DialogContent>
    </Dialog>
  );
}

/** Ajakan kontekstual ke Skuling. `children` adalah kalimat ajakan; kode disisipkan lewat <SkulingCode />. */
export function SkulingCTA({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-2xl border border-cta/60 bg-cta/15 p-4 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
        <MascotAvatar className="size-11" />
        <p className="min-w-0 text-sm leading-relaxed text-foreground">{children}</p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <CopyCodeButton />
        <Button asChild variant="outline" size="sm" className="rounded-full">
          <a href={SKULING_URL} target="_blank" rel="noopener noreferrer">
            Buka Skuling <ExternalLink />
          </a>
        </Button>
      </div>
    </div>
  );
}

export const SkulingCode = CodeChip;

export function SchoolQuotaCTA() {
  return (
    <SkulingCTA>
      Peringkatmu mepet/belum masuk kuota SNBP? Jangan panik, langsung fokus curi start SNBT lewat
      Tryout Skuling — pakai kode <SkulingCode /> untuk diskon <strong>10%</strong>.
    </SkulingCTA>
  );
}

export function TkaPracticeCTA() {
  return (
    <SkulingCTA>
      Perkuat pemahamanmu dengan latihan soal TKA & SNBT di Skuling. Pakai kode <SkulingCode />{" "}
      untuk diskon <strong>10%</strong> dan mulai latihan lebih terarah.
    </SkulingCTA>
  );
}

/** Kartu funnel utama di halaman hasil Tryout Mini. */
export function TryoutFullCTA() {
  return (
    <section
      aria-label="Tryout UTBK Full di Skuling"
      className="relative overflow-hidden rounded-2xl border-2 border-cta bg-cta/20 p-5 shadow-pop sm:p-6 sm:pr-44"
    >
      <Mascot
        decorative
        className="pointer-events-none absolute -bottom-10 right-5 hidden h-52 sm:block"
      />
      <MascotAvatar className="mb-3 size-14 sm:hidden" />
      <p className="text-xs font-extrabold uppercase tracking-wide text-primary">
        Langkah berikutnya
      </p>
      <h2 className="mt-1 text-xl font-extrabold text-foreground sm:text-2xl">
        Ini baru simulasi 7 soal!
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-foreground sm:text-base">
        Uji ketahanan aslimu di <strong>Tryout UTBK Full 7 Subtes</strong> dengan sistem penilaian
        IRT di Skuling. Pakai kode <SkulingCode /> untuk <strong>Diskon 10%</strong>.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <CopyCodeButton size="lg" label="Salin Kode SKL-GASAMBIS" />
        <Button asChild variant="default" size="lg" className="rounded-full">
          <a href={SKULING_URL} target="_blank" rel="noopener noreferrer">
            Buka skuling.id <ExternalLink />
          </a>
        </Button>
      </div>
    </section>
  );
}

/** CTA ringkas satu baris untuk bagian bawah kartu latihan. */
export function SkulingMiniCTA({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-cta/15 px-3 py-2">
      <p className="min-w-0 text-xs leading-relaxed text-foreground">{children}</p>
      <CopyCodeButton className="shrink-0" />
    </div>
  );
}

/** Kotak kode voucher dengan tombol salin 1 klik. */
export function CouponBox({ className }: { className?: string | undefined }) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-primary/40 bg-accent p-4",
        className,
      )}
    >
      <span className="min-w-0 truncate font-mono text-lg font-extrabold tracking-wide text-primary sm:text-xl">
        {COUPON_CODE}
      </span>
      <CopyCodeButton size="default" className="shrink-0" />
    </div>
  );
}

/** Daftar langkah bernomor, dipakai untuk panduan klaim kupon. */
export function NumberedSteps({ steps }: { steps: readonly string[] }) {
  return (
    <ol className="space-y-2.5 text-sm">
      {steps.map((step, i) => (
        <li key={step} className="flex gap-3">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
            {i + 1}
          </span>
          <span className="min-w-0 pt-0.5 text-foreground">{step}</span>
        </li>
      ))}
    </ol>
  );
}

export const COUPON_STEPS = STEPS;
