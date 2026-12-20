"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarInputProps {
  value: number;
  onChange: (value: number) => void;
  label: string;
}

export function StarInput({
  value,
  onChange,
  label,
}: StarInputProps): React.JSX.Element {
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-1">
      {[1, 2, 3, 4, 5].map((position: number) => (
        <button
          key={position}
          type="button"
          role="radio"
          aria-checked={value === position}
          aria-label={`${position} / 5`}
          onClick={(): void => onChange(position)}
          className="rounded p-1 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <Star
            className={cn(
              "size-8 transition-colors",
              position <= value
                ? "fill-amber-400 text-amber-400"
                : "text-muted-foreground/40",
            )}
          />
        </button>
      ))}
    </div>
  );
}
