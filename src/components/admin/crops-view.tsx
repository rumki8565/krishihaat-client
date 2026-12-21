"use client";

import { useState } from "react";
import {
  Loader2,
  Pencil,
  Plus,
  Power,
  PowerOff,
  Sprout,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/page-header";
import { DataError, TableSkeleton } from "@/components/dashboard/data-state";
import {
  CropDialog,
  type CropDialogTarget,
} from "@/components/admin/crop-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { SafeImage } from "@/components/shared/safe-image";
import { ActiveBadge } from "@/components/shared/status-badges";
import { Button } from "@/components/ui/button";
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
import { ApiError } from "@/lib/api";
import { categoryLabelKey } from "@/lib/categories";
import { fillTemplate } from "@/lib/format";
import { apiFetchAuth } from "@/lib/token";
import type { Crop } from "@/types/crop";

interface CropsResponse {
  success: boolean;
  crops: Crop[];
}

interface CropActionsProps {
  crop: Crop;
  busy: boolean;
  onEdit: (crop: Crop) => void;
  onToggle: (crop: Crop) => void;
  onDelete: (crop: Crop) => void;
}

function CropActions({
  crop,
  busy,
  onEdit,
  onToggle,
  onDelete,
}: CropActionsProps): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <Button
        size="icon"
        variant="outline"
        className="size-8"
        disabled={busy}
        aria-label={t("myBatches.edit")}
        title={t("myBatches.edit")}
        onClick={(): void => onEdit(crop)}
      >
        <Pencil className="size-4" />
      </Button>
      <Button
        size="sm"
        variant="outline"
        disabled={busy}
        onClick={(): void => onToggle(crop)}
      >
        {busy ? (
          <Loader2 className="size-4 animate-spin" />
        ) : crop.isActive ? (
          <PowerOff className="size-4" />
        ) : (
          <Power className="size-4" />
        )}
        {crop.isActive ? t("crops.deactivate") : t("crops.activate")}
      </Button>
      <Button
        size="icon"
        variant="outline"
        className="size-8 text-destructive hover:text-destructive"
        disabled={busy}
        aria-label={t("myBatches.delete")}
        title={t("myBatches.delete")}
        onClick={(): void => onDelete(crop)}
      >
        <Trash2 className="size-4" />
      </Button>
    </div>
  );
}

export function CropsView(): React.JSX.Element {
  const { t } = useLanguage();
  const crops = useAuthedData<CropsResponse>("/api/crops");
  const [dialog, setDialog] = useState<CropDialogTarget | null>(null);
  const [deleting, setDeleting] = useState<Crop | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  function categoryName(category: string): string {
    const key = categoryLabelKey(category);
    return key ? t(key) : category;
  }

  async function toggleActive(crop: Crop): Promise<void> {
    setBusyId(crop._id);
    try {
      await apiFetchAuth<unknown>(`/api/crops/${crop._id}`, {
        method: "PATCH",
        body: { isActive: !crop.isActive },
      });
      toast.success(
        crop.isActive
          ? t("crops.toast.deactivated")
          : t("crops.toast.activated"),
      );
      crops.refresh();
    } catch (error) {
      toast.error(
        error instanceof ApiError ? error.message : t("crops.toast.failed"),
      );
    } finally {
      setBusyId(null);
    }
  }

  // a crop used by any batch is refused by the server, and its message is shown as an error toast
  async function handleDelete(): Promise<void> {
    if (!deleting) {
      return;
    }
    try {
      await apiFetchAuth<unknown>(`/api/crops/${deleting._id}`, {
        method: "DELETE",
      });
      toast.success(t("crops.toast.deleted"));
      crops.refresh();
    } catch (error) {
      toast.error(
        error instanceof ApiError ? error.message : t("crops.toast.failed"),
      );
    }
  }

  function renderBody(): React.JSX.Element {
    if (crops.state.status === "loading") {
      return <TableSkeleton />;
    }
    if (crops.state.status === "error") {
      return <DataError onRetry={crops.reload} />;
    }

    const list: Crop[] = crops.state.data.crops;
    if (list.length === 0) {
      return (
        <EmptyState
          icon={Sprout}
          title={t("crops.empty")}
          hint={t("crops.emptyHint")}
        >
          <Button onClick={(): void => setDialog({ mode: "create" })}>
            {t("crops.add")}
          </Button>
        </EmptyState>
      );
    }

    return (
      <>
        <div className="hidden rounded-xl border bg-card md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("table.crop")}</TableHead>
                <TableHead>{t("details.category")}</TableHead>
                <TableHead>{t("crops.form.season")}</TableHead>
                <TableHead>{t("table.status")}</TableHead>
                <TableHead>{t("table.actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {list.map((crop: Crop) => (
                <TableRow key={crop._id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <SafeImage
                        src={crop.image}
                        alt={crop.name}
                        className="size-12 shrink-0 rounded-lg"
                      />
                      <p className="font-medium">{crop.name}</p>
                    </div>
                  </TableCell>
                  <TableCell>{categoryName(crop.category)}</TableCell>
                  <TableCell>{crop.season}</TableCell>
                  <TableCell>
                    <ActiveBadge active={crop.isActive} />
                  </TableCell>
                  <TableCell>
                    <CropActions
                      crop={crop}
                      busy={busyId === crop._id}
                      onEdit={(target: Crop): void =>
                        setDialog({ mode: "edit", crop: target })
                      }
                      onToggle={(target: Crop): void => {
                        void toggleActive(target);
                      }}
                      onDelete={setDeleting}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="space-y-4 md:hidden">
          {list.map((crop: Crop) => (
            <article
              key={crop._id}
              className="space-y-3 rounded-xl border bg-card p-4 shadow-sm"
            >
              <div className="flex gap-3">
                <SafeImage
                  src={crop.image}
                  alt={crop.name}
                  className="size-16 shrink-0 rounded-lg"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{crop.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {categoryName(crop.category)}
                  </p>
                  <p className="text-xs text-muted-foreground">{crop.season}</p>
                </div>
                <ActiveBadge active={crop.isActive} />
              </div>
              <CropActions
                crop={crop}
                busy={busyId === crop._id}
                onEdit={(target: Crop): void =>
                  setDialog({ mode: "edit", crop: target })
                }
                onToggle={(target: Crop): void => {
                  void toggleActive(target);
                }}
                onDelete={setDeleting}
              />
            </article>
          ))}
        </div>
      </>
    );
  }

  return (
    <div>
      <PageHeader
        title={t("crops.title")}
        description={t("crops.subtitle")}
        actions={
          <Button onClick={(): void => setDialog({ mode: "create" })}>
            <Plus className="size-4" />
            {t("crops.add")}
          </Button>
        }
      />
      {renderBody()}

      <CropDialog
        target={dialog}
        onClose={(): void => setDialog(null)}
        onSaved={crops.refresh}
      />

      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open: boolean): void => {
          if (!open) {
            setDeleting(null);
          }
        }}
        title={t("crops.delete.title")}
        description={fillTemplate(t("crops.delete.text"), {
          name: deleting?.name ?? "",
        })}
        confirmLabel={t("myBatches.delete.confirm")}
        cancelLabel={t("confirm.back")}
        onConfirm={handleDelete}
      />
    </div>
  );
}
