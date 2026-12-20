"use client";

import { CloudOff } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/components/providers/language-provider";

export function DataError({
  onRetry,
}: {
  onRetry: () => void;
}): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <EmptyState
      icon={CloudOff}
      title={t("dash.error.title")}
      hint={t("home.batches.errorHint")}
    >
      <Button variant="outline" onClick={onRetry}>
        {t("dash.error.retry")}
      </Button>
    </EmptyState>
  );
}

export function StatGridSkeleton({
  count,
}: {
  count: number;
}): React.JSX.Element {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: count }, (_, index: number) => (
        <Skeleton key={index} className="h-24 rounded-xl" />
      ))}
    </div>
  );
}

export function TableSkeleton({
  rows = 5,
}: {
  rows?: number;
}): React.JSX.Element {
  return (
    <div className="space-y-3">
      <Skeleton className="h-10 w-full rounded-lg" />
      {Array.from({ length: rows }, (_, index: number) => (
        <Skeleton key={index} className="h-16 w-full rounded-lg" />
      ))}
    </div>
  );
}
