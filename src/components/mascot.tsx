import { cn } from "@/lib/utils";

/** Maskot Sobat PTN utuh (melambai). Atur tinggi lewat className, mis. "h-40". */
export function Mascot({
  className,
  decorative = false,
}: {
  className?: string;
  decorative?: boolean;
}) {
  return (
    <img
      src="/mascot-sobatptn.png"
      width={442}
      height={720}
      alt={decorative ? "" : "Maskot Sobat PTN melambai"}
      className={cn("w-auto shrink-0 select-none object-contain", className)}
      draggable={false}
    />
  );
}

/** Wajah maskot dalam bingkai lingkaran putih; dipakai sebagai logo dan avatar. */
export function MascotAvatar({ className }: { className?: string | undefined }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 overflow-hidden rounded-full border border-border bg-white",
        className,
      )}
    >
      <img
        src="/mascot-sobatptn-face.png"
        width={192}
        height={192}
        alt=""
        className="size-full object-contain"
        draggable={false}
      />
    </span>
  );
}
