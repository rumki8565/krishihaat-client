"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";

export function ErrorMessage({
  icon,
}: {
  icon: LucideIcon;
}): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <EmptyState
        icon={icon}
        title={t("details.error")}
        hint={t("home.batches.errorHint")}
      >
        <Button variant="outline" asChild>
          <Link href="/batches">{t("details.back")}</Link>
        </Button>
      </EmptyState>
    </main>
  );
}
