import { CheckCircle2, XCircle } from "lucide-react";

import { OPTION_LETTERS } from "@/lib/materi-data";
import { cn } from "@/lib/utils";

/** Daftar opsi A–E. Saat `reveal`, kunci jawaban dan pilihan yang salah diberi tanda. */
export function OptionList({
  label,
  options,
  selected,
  answer,
  reveal,
  onSelect,
}: {
  label: string;
  options: readonly string[];
  selected: number | null;
  answer: number;
  reveal: boolean;
  onSelect?: (index: number) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="space-y-2">
      {options.map((option, i) => {
        const picked = selected === i;
        const isKey = reveal && i === answer;
        const isWrong = reveal && picked && i !== answer;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={picked}
            disabled={reveal || !onSelect}
            onClick={() => onSelect?.(i)}
            className={cn(
              "grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 rounded-xl border p-3 text-left text-sm leading-relaxed transition-colors",
              isKey && "border-success bg-success/10",
              isWrong && "border-destructive bg-destructive/5",
              !reveal && picked && "border-primary bg-accent",
              !isKey && !isWrong && !(picked && !reveal) && "border-border bg-card",
              !reveal && onSelect && "hover:bg-accent",
            )}
          >
            <span
              className={cn(
                "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                picked || isKey
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {OPTION_LETTERS[i]}
            </span>
            <span className="min-w-0 pt-0.5">{option}</span>
            {isKey ? (
              <CheckCircle2
                className="mt-0.5 size-4 shrink-0 text-success"
                aria-label="Jawaban benar"
              />
            ) : isWrong ? (
              <XCircle
                className="mt-0.5 size-4 shrink-0 text-destructive"
                aria-label="Jawabanmu salah"
              />
            ) : (
              <span />
            )}
          </button>
        );
      })}
    </div>
  );
}

export function Passage({ text }: { text: string }) {
  return (
    <blockquote className="rounded-2xl border-l-4 border-highlight bg-muted/60 p-3 text-sm leading-relaxed">
      {text}
    </blockquote>
  );
}
