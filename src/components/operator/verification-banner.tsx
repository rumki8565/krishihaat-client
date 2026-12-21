"use client";

import { Clock } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";

export function VerificationBanner(): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <div
      role="status"
      className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-100"
    >
      <Clock className="mt-0.5 size-5 shrink-0" />
      <div>
        <p className="font-semibold">{t("op.verify.title")}</p>
        <p className="text-sm">{t("op.verify.banner")}</p>
      </div>
    </div>
  );
}
