"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Ban,
  ListChecks,
  Loader2,
  Package,
  Pencil,
  PackageCheck,
  Plus,
  Trash2,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/page-header";
import { DataError, TableSkeleton } from "@/components/dashboard/data-state";
import { EditBatchDialog } from "@/components/operator/edit-batch-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { SafeImage } from "@/components/shared/safe-image";
import { BatchStatusBadge } from "@/components/shared/status-badges";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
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
import type { TranslationKey } from "@/i18n/dictionaries";
import { ApiError } from "@/lib/api";
import {
  fillTemplate,
  formatBdt,
  formatDate,
  formatNumber,
} from "@/lib/format";
import { apiFetchAuth } from "@/lib/token";
import type { Batch } from "@/types/batch";

type StatusAction = "dispatched" | "delivered" | "cancelled";

type PendingConfirm = { kind: "delete" | "cancel"; batch: Batch } | null;

const STATUS_TOASTS: Record<StatusAction, TranslationKey> = {
  dispatched: "myBatches.toast.dispatched",
  delivered: "myBatches.toast.delivered",
  cancelled: "myBatches.toast.cancelled",
};

interface BatchesResponse {
  success: boolean;
  batches: Batch[];
}

interface BatchActionsProps {
  batch: Batch;
  busy: boolean;
  onEdit: (batch: Batch) => void;
  onDelete: (batch: Batch) => void;
  onCancel: (batch: Batch) => void;
  onStatus: (batch: Batch, status: "dispatched" | "delivered") => void;
}

function BatchActions({
  batch,
  busy,
  onEdit,
  onDelete,
  onCancel,
  onStatus,
}: BatchActionsProps): React.JSX.Element {
  const { t } = useLanguage();
  const soldKg: number = batch.totalKg - batch.availableKg;
  const hasSales: boolean = soldKg > 0;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <Button size="sm" variant="outline" asChild>
        <Link href={`/dashboard/operator/my-batches/${batch._id}`}>
          <ListChecks className="size-4" />
          {t("myBatches.viewOrders")}
        </Link>
      </Button>

      {batch.status === "open" ? (
        <Button
          size="sm"
          disabled={busy}
          onClick={(): void => onStatus(batch, "dispatched")}
        >
          {busy ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Truck className="size-4" />
          )}
          {t("myBatches.markDispatched")}
        </Button>
      ) : null}

      {batch.status === "dispatched" ? (
        <Button
          size="sm"
          disabled={busy}
          onClick={(): void => onStatus(batch, "delivered")}
        >
          {busy ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <PackageCheck className="size-4" />
          )}
          {t("myBatches.markDelivered")}
        </Button>
      ) : null}

      {batch.status === "open" ? (
        <Button
          size="sm"
          variant="outline"
          disabled={busy}
          className="text-destructive hover:text-destructive"
          onClick={(): void => onCancel(batch)}
        >
          <Ban className="size-4" />
          {t("myBatches.cancelBatch")}
        </Button>
      ) : null}

      {batch.status === "open" ? (
        <Button
          size="icon"
          variant="outline"
          className="size-8"
          disabled={busy}
          aria-label={t("myBatches.edit")}
          title={t("myBatches.edit")}
          onClick={(): void => onEdit(batch)}
        >
          <Pencil className="size-4" />
        </Button>
      ) : null}

      <Button
        size="icon"
        variant="outline"
        className="size-8 text-destructive hover:text-destructive"
        disabled={busy || hasSales}
        aria-label={t("myBatches.delete")}
        title={hasSales ? t("myBatches.deleteBlocked") : t("myBatches.delete")}
        onClick={(): void => onDelete(batch)}
      >
        <Trash2 className="size-4" />
      </Button>
    </div>
  );
}

export function MyBatchesView(): React.JSX.Element {
  const { t, language } = useLanguage();
  const batches = useAuthedData<BatchesResponse>("/api/batches/my");
  const [editing, setEditing] = useState<Batch | null>(null);
  const [confirm, setConfirm] = useState<PendingConfirm>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  async function runStatus(batch: Batch, status: StatusAction): Promise<void> {
    setBusyId(batch._id);
    try {
      await apiFetchAuth<unknown>(`/api/batches/${batch._id}/status`, {
        method: "PATCH",
        body: { status },
      });
      toast.success(t(STATUS_TOASTS[status]));
      batches.refresh();
    } catch (error) {
      toast.error(
        error instanceof ApiError ? error.message : t("myBatches.toast.failed"),
      );
    } finally {
      setBusyId(null);
    }
  }

  async function runDelete(batch: Batch): Promise<void> {
    try {
      await apiFetchAuth<unknown>(`/api/batches/${batch._id}`, {
        method: "DELETE",
      });
      toast.success(t("myBatches.toast.deleted"));
      batches.refresh();
    } catch (error) {
      toast.error(
        error instanceof ApiError ? error.message : t("myBatches.toast.failed"),
      );
    }
  }

  async function handleConfirm(): Promise<void> {
    if (!confirm) {
      return;
    }
    if (confirm.kind === "delete") {
      await runDelete(confirm.batch);
    } else {
      await runStatus(confirm.batch, "cancelled");
    }
  }

  const confirmTitle: string = confirm?.batch.title ?? "";
  const isDelete: boolean = confirm?.kind === "delete";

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
          icon={Package}
          title={t("myBatches.empty")}
          hint={t("myBatches.emptyHint")}
        >
          <Button asChild>
            <Link href="/dashboard/operator/add-batch">
              {t("myBatches.add")}
            </Link>
          </Button>
        </EmptyState>
      );
    }

    return (
      <>
        <div className="hidden rounded-xl border bg-card lg:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("table.batch")}</TableHead>
                <TableHead>{t("table.harvest")}</TableHead>
                <TableHead>{t("table.kg")}</TableHead>
                <TableHead>{t("table.price")}</TableHead>
                <TableHead>{t("table.status")}</TableHead>
                <TableHead>{t("table.actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {list.map((batch: Batch) => {
                const soldKg: number = batch.totalKg - batch.availableKg;
                const percent: number =
                  batch.totalKg > 0
                    ? Math.round((soldKg / batch.totalKg) * 100)
                    : 0;
                return (
                  <TableRow key={batch._id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <SafeImage
                          src={batch.image}
                          alt={batch.title}
                          className="size-12 shrink-0 rounded-lg"
                        />
                        <div className="min-w-0">
                          <p className="line-clamp-2 max-w-56 whitespace-normal font-medium">
                            {batch.title}
                          </p>
                          <p className="text-xs text-primary">
                            {batch.cropName}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {formatDate(batch.harvestDate, language)}
                    </TableCell>
                    <TableCell>
                      <p className="mb-1 text-sm font-medium">
                        {fillTemplate(t("myBatches.sold"), {
                          sold: formatNumber(soldKg, language),
                          total: formatNumber(batch.totalKg, language),
                        })}
                      </p>
                      <Progress value={percent} className="h-1.5 w-28" />
                    </TableCell>
                    <TableCell className="font-semibold">
                      {formatBdt(batch.pricePerKg, language)}
                    </TableCell>
                    <TableCell>
                      <BatchStatusBadge status={batch.status} />
                    </TableCell>
                    <TableCell className="min-w-72 whitespace-normal">
                      <BatchActions
                        batch={batch}
                        busy={busyId === batch._id}
                        onEdit={setEditing}
                        onDelete={(target: Batch): void =>
                          setConfirm({ kind: "delete", batch: target })
                        }
                        onCancel={(target: Batch): void =>
                          setConfirm({ kind: "cancel", batch: target })
                        }
                        onStatus={(
                          target: Batch,
                          status: "dispatched" | "delivered",
                        ): void => {
                          void runStatus(target, status);
                        }}
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        <div className="space-y-4 lg:hidden">
          {list.map((batch: Batch) => {
            const soldKg: number = batch.totalKg - batch.availableKg;
            const percent: number =
              batch.totalKg > 0
                ? Math.round((soldKg / batch.totalKg) * 100)
                : 0;
            return (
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
                  </div>
                  <BatchStatusBadge status={batch.status} />
                </div>

                <dl className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      {t("table.harvest")}
                    </dt>
                    <dd className="font-medium">
                      {formatDate(batch.harvestDate, language)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      {t("table.price")}
                    </dt>
                    <dd className="font-semibold">
                      {formatBdt(batch.pricePerKg, language)}
                    </dd>
                  </div>
                </dl>

                <div className="space-y-1">
                  <p className="text-sm font-medium">
                    {fillTemplate(t("myBatches.sold"), {
                      sold: formatNumber(soldKg, language),
                      total: formatNumber(batch.totalKg, language),
                    })}
                  </p>
                  <Progress value={percent} className="h-1.5" />
                </div>

                <BatchActions
                  batch={batch}
                  busy={busyId === batch._id}
                  onEdit={setEditing}
                  onDelete={(target: Batch): void =>
                    setConfirm({ kind: "delete", batch: target })
                  }
                  onCancel={(target: Batch): void =>
                    setConfirm({ kind: "cancel", batch: target })
                  }
                  onStatus={(
                    target: Batch,
                    status: "dispatched" | "delivered",
                  ): void => {
                    void runStatus(target, status);
                  }}
                />
              </article>
            );
          })}
        </div>
      </>
    );
  }

  return (
    <div>
      <PageHeader
        title={t("myBatches.title")}
        description={t("myBatches.subtitle")}
        actions={
          <Button asChild>
            <Link href="/dashboard/operator/add-batch">
              <Plus className="size-4" />
              {t("myBatches.add")}
            </Link>
          </Button>
        }
      />
      {renderBody()}

      <EditBatchDialog
        batch={editing}
        onClose={(): void => setEditing(null)}
        onSaved={batches.refresh}
      />

      <ConfirmDialog
        open={confirm !== null}
        onOpenChange={(open: boolean): void => {
          if (!open) {
            setConfirm(null);
          }
        }}
        title={
          isDelete ? t("myBatches.delete.title") : t("myBatches.cancel.title")
        }
        description={fillTemplate(
          isDelete ? t("myBatches.delete.text") : t("myBatches.cancel.text"),
          {
            title: confirmTitle,
          },
        )}
        confirmLabel={
          isDelete
            ? t("myBatches.delete.confirm")
            : t("myBatches.cancel.confirm")
        }
        cancelLabel={t("confirm.back")}
        onConfirm={handleConfirm}
      />
    </div>
  );
}
