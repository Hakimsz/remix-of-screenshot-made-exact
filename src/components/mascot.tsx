import { cn } from "@/lib/utils";

/** Logo Sobat PTN berukuran sedang/besar (Hero, CTA, Tryout). */
export function Mascot({
  className,
  decorative = false,
}: {
  className?: string;
  decorative?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex aspect-square shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-lg ring-4 ring-white/25",
        className ?? "h-24",
      )}
    >
      <img
        src="/logo-sobatptn.png"
        alt={decorative ? "" : "Logo Sobat PTN"}
        aria-hidden={decorative || undefined}
        className="size-full rounded-full object-contain"
        draggable={false}
      />
    </span>
  );
}

/** Logo Sobat PTN dalam bingkai lingkaran putih; dipakai di header & sidebar. */
export function MascotAvatar({ className }: { className?: string | undefined }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 overflow-hidden rounded-full border border-border bg-white p-0.5 shadow-sm",
        className,
      )}
    >
      <img
        src="/logo-sobatptn.png"
        alt=""
        className="size-full rounded-full object-contain"
        draggable={false}
      />
    </span>
  );
}
