"use client";

import { Leaf } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";

export function RouteLoading(): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <div
      role="status"
      className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-muted-foreground"
    >
      <span className="flex size-14 animate-pulse items-center justify-center rounded-2xl bg-primary text-primary-foreground">
        <Leaf className="size-7" />
      </span>
      <p className="text-sm font-medium">{t("common.loading")}</p>
    </div>
  );
}
