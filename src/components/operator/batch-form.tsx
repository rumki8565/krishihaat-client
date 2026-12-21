"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { FormField } from "@/components/auth/form-field";
import { AiDescriptionHelper } from "@/components/operator/ai-description-helper";
import { ImageField } from "@/components/shared/image-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/components/providers/language-provider";
import {
  tomorrowInDhaka,
  validateBatchForm,
  type BatchFormErrors,
  type BatchFormValues,
  type FieldError,
} from "@/lib/batch-form";
import { DISTRICTS } from "@/lib/districts";
import { fillTemplate, formatNumber } from "@/lib/format";
import { SELECT_CLASS } from "@/lib/styles";
import type { Crop } from "@/types/crop";

export interface OperatorInfo {
  name: string;
  email: string;
  farmName: string;
}

interface BatchFormProps {
  mode: "create" | "edit";
  initial: BatchFormValues;
  submitLabel: string;
  onSubmit: (values: BatchFormValues) => Promise<void>;
  crops?: Crop[];
  cropName?: string;
  soldKg?: number;
  originalDate?: string;
  operator?: OperatorInfo;
}

export function BatchForm({
  mode,
  initial,
  submitLabel,
  onSubmit,
  crops,
  cropName,
  soldKg,
  originalDate,
  operator,
}: BatchFormProps): React.JSX.Element {
  const { t, language } = useLanguage();
  const [values, setValues] = useState<BatchFormValues>(initial);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const sold: number = soldKg ?? 0;
  const errors: BatchFormErrors = validateBatchForm(values, {
    mode,
    soldKg: sold,
    originalDate: originalDate ?? "",
    fmt: (value: number): string => formatNumber(value, language),
  });

  function errorText(error: FieldError | undefined): string | undefined {
    if (!submitted || !error) {
      return undefined;
    }
    return fillTemplate(t(error.key), error.params ?? {});
  }

  function update(key: keyof BatchFormValues, value: string): void {
    setValues(
      (current: BatchFormValues): BatchFormValues => ({
        ...current,
        [key]: value,
      }),
    );
  }

  const aiCropName: string =
    mode === "create"
      ? (crops?.find((crop: Crop): boolean => crop._id === values.cropId)
          ?.name ?? "")
      : (cropName ?? "");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) {
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit(values);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {operator ? (
        <fieldset className="space-y-3 rounded-lg border bg-muted/40 p-4">
          <legend className="px-1 text-sm font-semibold">
            {t("addBatch.operatorInfo")}
          </legend>
          <div className="grid gap-3 sm:grid-cols-3">
            <FormField id="op-name" label={t("details.operatorName")}>
              <Input
                id="op-name"
                value={operator.name}
                readOnly
                className="bg-muted"
              />
            </FormField>
            <FormField id="op-email" label={t("order.form.email")}>
              <Input
                id="op-email"
                value={operator.email}
                readOnly
                className="bg-muted"
              />
            </FormField>
            <FormField id="op-farm" label={t("auth.farmName")}>
              <Input
                id="op-farm"
                value={operator.farmName}
                readOnly
                className="bg-muted"
              />
            </FormField>
          </div>
        </fieldset>
      ) : null}

      {mode === "create" ? (
        <FormField
          id="bf-crop"
          label={t("batchForm.crop")}
          error={errorText(errors.cropId)}
        >
          <select
            id="bf-crop"
            value={values.cropId}
            aria-invalid={submitted && Boolean(errors.cropId)}
            className={SELECT_CLASS}
            onChange={(event): void => update("cropId", event.target.value)}
          >
            <option value="">{t("batchForm.crop.placeholder")}</option>
            {(crops ?? []).map((crop: Crop) => (
              <option key={crop._id} value={crop._id}>
                {crop.name}
              </option>
            ))}
          </select>
        </FormField>
      ) : (
        <FormField id="bf-crop-locked" label={t("batchForm.crop")}>
          <Input
            id="bf-crop-locked"
            value={cropName ?? ""}
            readOnly
            className="bg-muted"
          />
          <p className="text-xs text-muted-foreground">
            {t("batchForm.cropLocked")}
          </p>
        </FormField>
      )}

      <FormField
        id="bf-title"
        label={t("batchForm.title")}
        error={errorText(errors.title)}
      >
        <Input
          id="bf-title"
          value={values.title}
          aria-invalid={submitted && Boolean(errors.title)}
          onChange={(event): void => update("title", event.target.value)}
        />
      </FormField>

      <FormField
        id="bf-description"
        label={t("batchForm.description")}
        error={errorText(errors.description)}
      >
        <Textarea
          id="bf-description"
          rows={5}
          value={values.description}
          aria-invalid={submitted && Boolean(errors.description)}
          onChange={(event): void => update("description", event.target.value)}
        />
      </FormField>

      <AiDescriptionHelper
        cropName={aiCropName}
        district={values.district}
        onGenerated={(description: string): void =>
          update("description", description)
        }
      />

      <ImageField
        id="bf-image"
        label={t("batchForm.image")}
        value={values.image}
        onChange={(value: string): void => update("image", value)}
        error={errorText(errors.image)}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="bf-district"
          label={t("auth.district")}
          error={errorText(errors.district)}
        >
          <select
            id="bf-district"
            value={values.district}
            aria-invalid={submitted && Boolean(errors.district)}
            className={SELECT_CLASS}
            onChange={(event): void => update("district", event.target.value)}
          >
            <option value="">{t("auth.district.placeholder")}</option>
            {DISTRICTS.map((district: string) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="bf-date"
          label={t("batchForm.harvestDate")}
          error={errorText(errors.harvestDate)}
        >
          <Input
            id="bf-date"
            type="date"
            min={mode === "create" ? tomorrowInDhaka() : undefined}
            value={values.harvestDate}
            aria-invalid={submitted && Boolean(errors.harvestDate)}
            onChange={(event): void =>
              update("harvestDate", event.target.value)
            }
          />
          <p className="text-xs text-muted-foreground">
            {t("batchForm.harvestHint")}
          </p>
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="bf-total"
          label={t("batchForm.totalKg")}
          error={errorText(errors.totalKg)}
        >
          <Input
            id="bf-total"
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            value={values.totalKg}
            aria-invalid={submitted && Boolean(errors.totalKg)}
            onChange={(event): void => update("totalKg", event.target.value)}
          />
          {mode === "edit" && sold > 0 ? (
            <p className="text-xs text-muted-foreground">
              {fillTemplate(t("batchForm.soldHint"), {
                sold: formatNumber(sold, language),
              })}
            </p>
          ) : null}
        </FormField>

        <FormField
          id="bf-price"
          label={t("batchForm.price")}
          error={errorText(errors.pricePerKg)}
        >
          <Input
            id="bf-price"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            value={values.pricePerKg}
            aria-invalid={submitted && Boolean(errors.pricePerKg)}
            onChange={(event): void => update("pricePerKg", event.target.value)}
          />
        </FormField>

        <FormField
          id="bf-min"
          label={t("batchForm.minOrder")}
          error={errorText(errors.minOrderKg)}
        >
          <Input
            id="bf-min"
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            value={values.minOrderKg}
            aria-invalid={submitted && Boolean(errors.minOrderKg)}
            onChange={(event): void => update("minOrderKg", event.target.value)}
          />
        </FormField>

        <FormField
          id="bf-delivery"
          label={t("batchForm.delivery")}
          error={errorText(errors.deliveryCharge)}
        >
          <Input
            id="bf-delivery"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            value={values.deliveryCharge}
            aria-invalid={submitted && Boolean(errors.deliveryCharge)}
            onChange={(event): void =>
              update("deliveryCharge", event.target.value)
            }
          />
        </FormField>
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full sm:w-auto"
        disabled={submitting}
      >
        {submitting ? <Loader2 className="size-4 animate-spin" /> : null}
        {submitLabel}
      </Button>
    </form>
  );
}
