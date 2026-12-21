"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { FormField } from "@/components/auth/form-field";
import { ImageField } from "@/components/shared/image-field";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/components/providers/language-provider";
import type { TranslationKey } from "@/i18n/dictionaries";
import { ApiError } from "@/lib/api";
import { CATEGORY_OPTIONS } from "@/lib/batch-query";
import { SELECT_CLASS } from "@/lib/styles";
import { apiFetchAuth } from "@/lib/token";
import { isHttpUrl } from "@/lib/validation";
import type { Crop } from "@/types/crop";

export type CropDialogTarget =
  | { mode: "create" }
  | { mode: "edit"; crop: Crop };

interface CropValues {
  name: string;
  category: string;
  image: string;
  season: string;
  description: string;
}

type CropErrors = Partial<Record<keyof CropValues, TranslationKey>>;

function initialValues(target: CropDialogTarget): CropValues {
  if (target.mode === "edit") {
    const { name, category, image, season, description } = target.crop;
    return { name, category, image, season, description };
  }
  return { name: "", category: "", image: "", season: "", description: "" };
}

function validate(values: CropValues): CropErrors {
  const errors: CropErrors = {};
  if (values.name.trim().length < 2) errors.name = "crops.err.name";
  if (values.category === "") errors.category = "crops.err.category";
  if (!isHttpUrl(values.image.trim())) errors.image = "batchForm.err.image";
  if (values.season.trim().length < 2) errors.season = "crops.err.season";
  if (values.description.trim().length < 10)
    errors.description = "crops.err.description";
  return errors;
}

interface CropFormProps {
  target: CropDialogTarget;
  onSaved: () => void;
  onClose: () => void;
}

function CropForm({
  target,
  onSaved,
  onClose,
}: CropFormProps): React.JSX.Element {
  const { t } = useLanguage();
  const [values, setValues] = useState<CropValues>(initialValues(target));
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const errors: CropErrors = validate(values);

  function update(key: keyof CropValues, value: string): void {
    setValues(
      (current: CropValues): CropValues => ({ ...current, [key]: value }),
    );
  }

  function errorText(key: keyof CropValues): string | undefined {
    const error: TranslationKey | undefined = errors[key];
    return submitted && error ? t(error) : undefined;
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) {
      return;
    }

    const clean: CropValues = {
      name: values.name.trim(),
      category: values.category,
      image: values.image.trim(),
      season: values.season.trim(),
      description: values.description.trim(),
    };

    setSubmitting(true);
    try {
      if (target.mode === "create") {
        await apiFetchAuth<unknown>("/api/crops", {
          method: "POST",
          body: clean,
        });
        toast.success(t("crops.toast.created"));
      } else {
        // only the fields that changed are sent
        const original: CropValues = initialValues(target);
        const body: Partial<CropValues> = {};
        (Object.keys(clean) as (keyof CropValues)[]).forEach(
          (key: keyof CropValues): void => {
            if (clean[key] !== original[key]) {
              body[key] = clean[key];
            }
          },
        );
        if (Object.keys(body).length === 0) {
          toast.info(t("myBatches.noChanges"));
          return;
        }
        await apiFetchAuth<unknown>(`/api/crops/${target.crop._id}`, {
          method: "PATCH",
          body,
        });
        toast.success(t("crops.toast.updated"));
      }
      onSaved();
      onClose();
    } catch (error) {
      toast.error(
        error instanceof ApiError ? error.message : t("crops.toast.failed"),
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <FormField
        id="crop-name"
        label={t("crops.form.name")}
        error={errorText("name")}
      >
        <Input
          id="crop-name"
          value={values.name}
          aria-invalid={submitted && Boolean(errors.name)}
          onChange={(event): void => update("name", event.target.value)}
        />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="crop-category"
          label={t("crops.form.category")}
          error={errorText("category")}
        >
          <select
            id="crop-category"
            value={values.category}
            aria-invalid={submitted && Boolean(errors.category)}
            className={SELECT_CLASS}
            onChange={(event): void => update("category", event.target.value)}
          >
            <option value="">{t("crops.form.categoryPlaceholder")}</option>
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {t(option.label)}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="crop-season"
          label={t("crops.form.season")}
          error={errorText("season")}
        >
          <Input
            id="crop-season"
            value={values.season}
            placeholder={t("crops.form.seasonPlaceholder")}
            aria-invalid={submitted && Boolean(errors.season)}
            onChange={(event): void => update("season", event.target.value)}
          />
        </FormField>
      </div>

      <ImageField
        id="crop-image"
        label={t("crops.form.image")}
        value={values.image}
        onChange={(value: string): void => update("image", value)}
        error={errorText("image")}
      />

      <FormField
        id="crop-description"
        label={t("crops.form.description")}
        error={errorText("description")}
      >
        <Textarea
          id="crop-description"
          rows={3}
          value={values.description}
          aria-invalid={submitted && Boolean(errors.description)}
          onChange={(event): void => update("description", event.target.value)}
        />
      </FormField>

      <Button type="submit" className="w-full" disabled={submitting}>
        {submitting ? <Loader2 className="size-4 animate-spin" /> : null}
        {t("crops.save")}
      </Button>
    </form>
  );
}

interface CropDialogProps {
  target: CropDialogTarget | null;
  onClose: () => void;
  onSaved: () => void;
}

export function CropDialog({
  target,
  onClose,
  onSaved,
}: CropDialogProps): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <Dialog
      open={target !== null}
      onOpenChange={(open: boolean): void => {
        if (!open) {
          onClose();
        }
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {target?.mode === "edit"
              ? t("crops.editTitle")
              : t("crops.addTitle")}
          </DialogTitle>
          <DialogDescription>{t("crops.dialog.subtitle")}</DialogDescription>
        </DialogHeader>
        {target ? (
          <CropForm
            key={target.mode === "edit" ? target.crop._id : "new"}
            target={target}
            onSaved={onSaved}
            onClose={onClose}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
