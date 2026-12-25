import { cn } from "@/lib/utils";

function TogaSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("size-full", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="toga-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="55%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="toga-gold" x1="48" y1="26" x2="54" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#toga-bg)" />
      {/* Topi toga */}
      <path
        d="M32 16L10 26.5L32 37L54 26.5L32 16Z"
        fill="#FFFFFF"
        stroke="#E0E7FF"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Bagian bawah topi */}
      <path
        d="M19 32.5V42.5C19 46.2 24.8 49.5 32 49.5C39.2 49.5 45 46.2 45 42.5V32.5L32 38.8L19 32.5Z"
        fill="#DBEAFE"
      />
      {/* Tali & rumbai kuning emas */}
      <path
        d="M50 28.5V40"
        stroke="url(#toga-gold)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="50" cy="42.5" r="3.2" fill="url(#toga-gold)" />
      <path
        d="M47.5 46.5C47.5 45 48.6 44 50 44C51.4 44 52.5 45 52.5 46.5V49H47.5V46.5Z"
        fill="#FACC15"
      />
    </svg>
  );
}

/** Logo Toga Sobat PTN berukuran sedang/besar (Hero, CTA, Tryout). */
export function Mascot({
  className,
  decorative = false,
}: {
  className?: string;
  decorative?: boolean;
}) {
  return (
    <span
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Logo Toga Sobat PTN"}
      aria-hidden={decorative || undefined}
      className={cn(
        "inline-flex aspect-square shrink-0 select-none items-center justify-center rounded-3xl shadow-lg ring-4 ring-white/20",
        className ?? "h-24",
      )}
    >
      <TogaSvg />
    </span>
  );
}

/** Logo Toga dalam bingkai membulat; dipakai sebagai logo header & sidebar. */
export function MascotAvatar({ className }: { className?: string | undefined }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 overflow-hidden rounded-xl shadow-sm ring-2 ring-white/25",
        className,
      )}
    >
      <TogaSvg />
    </span>
  );
}
