import { useState } from "react";

import { Input } from "@/components/ui/input";
import { clamp } from "@/lib/calc";
import { cn } from "@/lib/utils";

/** Kolom angka yang boleh kosong; nilai selalu dijaga di antara min dan max. */
export function ScoreInput({
  value,
  onChange,
  min = 0,
  max = 100,
  className,
  ...rest
}: {
  value: number | null;
  onChange: (v: number | null) => void;
  min?: number;
  max?: number;
  className?: string;
  id?: string;
  "aria-label"?: string;
  placeholder?: string;
}) {
  const [text, setText] = useState(value === null ? "" : String(value));
  return (
    <Input
      {...rest}
      inputMode="decimal"
      value={text}
      className={cn("text-center tabular-nums", className)}
      onChange={(e) => {
        const raw = e.target.value.replace(",", ".");
        if (!/^\d*\.?\d*$/.test(raw)) return;
        setText(raw);
        if (raw === "" || raw === ".") onChange(null);
        else onChange(clamp(Number(raw), min, max));
      }}
      onBlur={() => setText(value === null ? "" : String(value))}
    />
  );
}
