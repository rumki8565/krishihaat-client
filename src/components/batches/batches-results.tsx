"use client";

import Link from "next/link";
import { CloudOff, SearchX } from "lucide-react";
import { BatchCard } from "@/components/batches/batch-card";
import { BatchPagination } from "@/components/batches/batch-pagination";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import { fillTemplate, formatNumber } from "@/lib/format";
import { hasActiveFilters, type BatchQuery } from "@/lib/batch-query";
import type { Batch, BatchListResponse } from "@/types/batch";

interface BatchesResultsProps {
  // null means the server could not be reached
  data: BatchListResponse | null;
  query: BatchQuery;
}

export function BatchesResults({
  data,
  query,
}: BatchesResultsProps): React.JSX.Element {
  const { t, language } = useLanguage();

  if (data === null) {
    return (
      <EmptyState
        icon={CloudOff}
        title={t("home.batches.error")}
        hint={t("home.batches.errorHint")}
      />
    );
  }

  if (data.total === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title={t("batches.empty")}
        hint={t("batches.emptyHint")}
      >
        {hasActiveFilters(query) ? (
          <Button variant="outline" asChild>
            <Link href="/batches">{t("batches.clear")}</Link>
          </Button>
        ) : null}
      </EmptyState>
    );
  }

  const from: number = (data.page - 1) * data.limit + 1;
  const to: number = from + data.batches.length - 1;

  return (
    <div>
      <p className="mb-5 text-sm text-muted-foreground" aria-live="polite">
        {fillTemplate(t("batches.results"), {
          from: formatNumber(from, language),
          to: formatNumber(to, language),
          total: formatNumber(data.total, language),
        })}
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.batches.map((batch: Batch, index: number) => (
          <BatchCard key={batch._id} batch={batch} index={index} />
        ))}
      </div>

      <BatchPagination
        query={query}
        page={data.page}
        totalPages={data.totalPages}
      />
    </div>
  );
}
