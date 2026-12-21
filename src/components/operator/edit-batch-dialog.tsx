"use client";

import { toast } from "sonner";
import { BatchForm } from "@/components/operator/batch-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLanguage } from "@/components/providers/language-provider";
import { ApiError } from "@/lib/api";
import {
  toDateInput,
  toUpdateBody,
  valuesFromBatch,
  type BatchFormValues,
  type UpdateBatchBody,
} from "@/lib/batch-form";
import { apiFetchAuth } from "@/lib/token";
import type { Batch } from "@/types/batch";

interface EditBatchDialogProps {
  batch: Batch | null;
  onClose: () => void;
  onSaved: () => void;
}

export function EditBatchDialog({
  batch,
  onClose,
  onSaved,
}: EditBatchDialogProps): React.JSX.Element {
  const { t } = useLanguage();

  async function handleSubmit(values: BatchFormValues): Promise<void> {
    if (!batch) {
      return;
    }
    const body: UpdateBatchBody = toUpdateBody(values, batch);
    if (Object.keys(body).length === 0) {
      toast.info(t("myBatches.noChanges"));
      return;
    }

    try {
      await apiFetchAuth<unknown>(`/api/batches/${batch._id}`, {
        method: "PATCH",
        body,
      });
      toast.success(t("myBatches.toast.updated"));
      onSaved();
      onClose();
    } catch (error) {
      toast.error(
        error instanceof ApiError ? error.message : t("myBatches.toast.failed"),
      );
    }
  }

  return (
    <Dialog
      open={batch !== null}
      onOpenChange={(open: boolean): void => {
        if (!open) {
          onClose();
        }
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t("myBatches.editTitle")}</DialogTitle>
          <DialogDescription>{t("myBatches.editSubtitle")}</DialogDescription>
        </DialogHeader>
        {batch ? (
          <BatchForm
            key={batch._id}
            mode="edit"
            initial={valuesFromBatch(batch)}
            cropName={batch.cropName}
            soldKg={batch.totalKg - batch.availableKg}
            originalDate={toDateInput(batch.harvestDate)}
            submitLabel={t("myBatches.save")}
            onSubmit={handleSubmit}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
