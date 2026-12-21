"use client";

import { useState } from "react";
import { Layers } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { DataError, TableSkeleton } from "@/components/dashboard/data-state";
import { FilterTabs } from "@/components/dashboard/filter-tabs";
import { EmptyState } from "@/components/shared/empty-state";
import { SafeImage } from "@/components/shared/safe-image";
import { BatchStatusBadge } from "@/components/shared/status-badges";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useLanguage } from "@/components/providers/language-provider";
import { useAuthedData } from "@/hooks/use-authed-data";
import { fillTemplate, formatDate, formatNumber } from "@/lib/format";
import type { Batch, BatchStatus } from "@/types/batch";

type StatusFilter = "all" | BatchStatus;

interface BatchesResponse {
  success: boolean;
  batches: Batch[];
}

export function AdminBatchesView(): React.JSX.Element {
  const { t, language } = useLanguage();
  const [status, setStatus] = useState<StatusFilter>("all");
  const batches = useAuthedData<BatchesResponse>(
    status === "all"
      ? "/api/admin/batches"
      : `/api/admin/batches?status=${status}`,
  );

  const options: { value: StatusFilter; label: string }[] = [
    { value: "all", label: t("user.orders.filter.all") },
    { value: "open", label: t("batchStatus.open") },
    { value: "dispatched", label: t("batchStatus.dispatched") },
    { value: "delivered", label: t("batchStatus.delivered") },
    { value: "cancelled", label: t("batchStatus.cancelled") },
  ];

  function soldText(batch: Batch): string {
    return fillTemplate(t("myBatches.sold"), {
      sold: formatNumber(batch.totalKg - batch.availableKg, language),
      total: formatNumber(batch.totalKg, language),
    });
  }

  function renderBody(): React.JSX.Element {
    if (batches.state.status === "loading") {
      return <TableSkeleton />;
    }
    if (batches.state.status === "error") {
      return <DataError onRetry={batches.reload} />;
    }

    const list: Batch[] = batches.state.data.batches;
    if (list.length === 0) {
      return (
        <EmptyState
          icon={Layers}
          title={t("adminBatches.empty")}
          hint={t("adminBatches.emptyHint")}
        />
      );
    }

    return (
      <>
        <div className="hidden rounded-xl border bg-card lg:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("table.batch")}</TableHead>
                <TableHead>{t("table.operator")}</TableHead>
                <TableHead>{t("table.crop")}</TableHead>
                <TableHead>{t("table.harvest")}</TableHead>
                <TableHead>{t("table.kg")}</TableHead>
                <TableHead>{t("table.status")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {list.map((batch: Batch) => (
                <TableRow key={batch._id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <SafeImage
                        src={batch.image}
                        alt={batch.title}
                        className="size-12 shrink-0 rounded-lg"
                      />
                      <p className="line-clamp-2 max-w-56 whitespace-normal font-medium">
                        {batch.title}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="font-medium">{batch.farmName}</p>
                    <p className="text-xs text-muted-foreground">
                      {batch.operatorName}
                    </p>
                  </TableCell>
                  <TableCell>{batch.cropName}</TableCell>
                  <TableCell>
                    {formatDate(batch.harvestDate, language)}
                  </TableCell>
                  <TableCell>{soldText(batch)}</TableCell>
                  <TableCell>
                    <BatchStatusBadge status={batch.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="space-y-4 lg:hidden">
          {list.map((batch: Batch) => (
            <article
              key={batch._id}
              className="space-y-3 rounded-xl border bg-card p-4 shadow-sm"
            >
              <div className="flex gap-3">
                <SafeImage
                  src={batch.image}
                  alt={batch.title}
                  className="size-16 shrink-0 rounded-lg"
                />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 font-semibold">{batch.title}</p>
                  <p className="text-sm text-primary">{batch.cropName}</p>
                  <p className="text-xs text-muted-foreground">
                    {batch.farmName} · {batch.operatorName}
                  </p>
                </div>
                <BatchStatusBadge status={batch.status} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="text-muted-foreground">
                  {t("table.harvest")}:{" "}
                  {formatDate(batch.harvestDate, language)}
                </span>
                <span className="font-medium">{soldText(batch)}</span>
              </div>
            </article>
          ))}
        </div>
      </>
    );
  }

  return (
    <div>
      <PageHeader
        title={t("adminBatches.title")}
        description={t("adminBatches.subtitle")}
      />
      <FilterTabs
        options={options}
        value={status}
        onChange={setStatus}
        label={t("table.status")}
      />
      {renderBody()}
    </div>
  );
}
