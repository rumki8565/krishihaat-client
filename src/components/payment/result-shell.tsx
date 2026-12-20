import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "success" | "warning" | "danger" | "neutral";

const TONES: Record<Tone, string> = {
  success:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  warning:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  danger: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  neutral: "bg-secondary text-primary",
};

interface ResultShellProps {
  icon: LucideIcon;
  tone: Tone;
  title: string;
  text?: string;
  children?: React.ReactNode;
}

export function ResultShell({
  icon: Icon,
  tone,
  title,
  text,
  children,
}: ResultShellProps): React.JSX.Element {
  return (
    <div className="space-y-6 rounded-2xl border bg-card p-6 text-center shadow-sm sm:p-10">
      <span
        className={cn(
          "mx-auto flex size-16 items-center justify-center rounded-full",
          TONES[tone],
        )}
      >
        <Icon className="size-8" />
      </span>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {title}
        </h1>
        {text ? (
          <p className="mx-auto max-w-xl leading-relaxed text-muted-foreground">
            {text}
          </p>
        ) : null}
      </div>
      {children}
    </div>
  );
}
