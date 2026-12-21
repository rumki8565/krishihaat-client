import type { TranslationKey } from "@/i18n/dictionaries";
import { DISTRICTS } from "@/lib/districts";
import { isHttpUrl } from "@/lib/validation";
import type { Batch } from "@/types/batch";

export interface BatchFormValues {
  cropId: string;
  title: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string; // YYYY-MM-DD
  totalKg: string;
  pricePerKg: string;
  minOrderKg: string;
  deliveryCharge: string;
}

export interface FieldError {
  key: TranslationKey;
  params?: Record<string, string>;
}

export type BatchFormErrors = Partial<
  Record<keyof BatchFormValues, FieldError>
>;

export interface ValidateContext {
  mode: "create" | "edit";
  soldKg: number;
  originalDate: string;
  fmt: (value: number) => string;
}

export interface CreateBatchBody {
  cropId: string;
  title: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
}

export type UpdateBatchBody = Partial<Omit<CreateBatchBody, "cropId">>;

const DAY_MS = 86_400_000;

function dhakaDate(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

// the earliest date a harvest can be set to
export function tomorrowInDhaka(): string {
  return dhakaDate(new Date(Date.now() + DAY_MS));
}

export function toDateInput(iso: string): string {
  return dhakaDate(new Date(iso));
}

function toIsoDate(date: string): string {
  return `${date}T00:00:00+06:00`;
}

export function emptyBatchValues(): BatchFormValues {
  return {
    cropId: "",
    title: "",
    description: "",
    image: "",
    district: "",
    harvestDate: "",
    totalKg: "",
    pricePerKg: "",
    minOrderKg: "",
    deliveryCharge: "",
  };
}

export function valuesFromBatch(batch: Batch): BatchFormValues {
  return {
    cropId: batch.cropId,
    title: batch.title,
    description: batch.description,
    image: batch.image,
    district: batch.district,
    harvestDate: toDateInput(batch.harvestDate),
    totalKg: String(batch.totalKg),
    pricePerKg: String(batch.pricePerKg),
    minOrderKg: String(batch.minOrderKg),
    deliveryCharge: String(batch.deliveryCharge),
  };
}

function parsePositive(raw: string): number | null {
  const trimmed: string = raw.trim();
  if (trimmed === "") {
    return null;
  }
  const value: number = Number(trimmed);
  return Number.isFinite(value) && value > 0 ? value : null;
}

function parseWhole(raw: string): number | null {
  const value: number | null = parsePositive(raw);
  return value !== null && Number.isInteger(value) ? value : null;
}

export function validateBatchForm(
  values: BatchFormValues,
  ctx: ValidateContext,
): BatchFormErrors {
  const errors: BatchFormErrors = {};

  if (ctx.mode === "create" && values.cropId === "") {
    errors.cropId = { key: "batchForm.err.crop" };
  }
  if (values.title.trim().length < 3) {
    errors.title = { key: "batchForm.err.title" };
  }
  if (values.description.trim().length < 10) {
    errors.description = { key: "batchForm.err.description" };
  }
  if (!isHttpUrl(values.image.trim())) {
    errors.image = { key: "batchForm.err.image" };
  }
  if (!DISTRICTS.includes(values.district)) {
    errors.district = { key: "auth.err.district" };
  }

  const dateChanged: boolean =
    ctx.mode === "create" || values.harvestDate !== ctx.originalDate;
  if (
    values.harvestDate === "" ||
    (dateChanged && values.harvestDate < tomorrowInDhaka())
  ) {
    errors.harvestDate = { key: "batchForm.err.date" };
  }

  const total: number | null = parseWhole(values.totalKg);
  if (total === null) {
    errors.totalKg = { key: "batchForm.err.totalKg" };
  } else if (ctx.mode === "edit" && total < ctx.soldKg) {
    errors.totalKg = {
      key: "batchForm.err.totalKgSold",
      params: { sold: ctx.fmt(ctx.soldKg) },
    };
  }

  if (parsePositive(values.pricePerKg) === null) {
    errors.pricePerKg = { key: "batchForm.err.price" };
  }

  const minOrder: number | null = parseWhole(values.minOrderKg);
  if (minOrder === null) {
    errors.minOrderKg = { key: "batchForm.err.minKg" };
  } else if (total !== null && minOrder > total) {
    errors.minOrderKg = { key: "batchForm.err.minKgTotal" };
  }

  if (parsePositive(values.deliveryCharge) === null) {
    errors.deliveryCharge = { key: "batchForm.err.delivery" };
  }

  return errors;
}

export function toCreateBody(values: BatchFormValues): CreateBatchBody {
  return {
    cropId: values.cropId,
    title: values.title.trim(),
    description: values.description.trim(),
    image: values.image.trim(),
    district: values.district,
    harvestDate: toIsoDate(values.harvestDate),
    totalKg: Number(values.totalKg),
    pricePerKg: Number(values.pricePerKg),
    minOrderKg: Number(values.minOrderKg),
    deliveryCharge: Number(values.deliveryCharge),
  };
}

// only the fields that really changed are sent
export function toUpdateBody(
  values: BatchFormValues,
  original: Batch,
): UpdateBatchBody {
  const body: UpdateBatchBody = {};

  if (values.title.trim() !== original.title) body.title = values.title.trim();
  if (values.description.trim() !== original.description)
    body.description = values.description.trim();
  if (values.image.trim() !== original.image) body.image = values.image.trim();
  if (values.district !== original.district) body.district = values.district;
  if (values.harvestDate !== toDateInput(original.harvestDate)) {
    body.harvestDate = toIsoDate(values.harvestDate);
  }
  if (Number(values.totalKg) !== original.totalKg)
    body.totalKg = Number(values.totalKg);
  if (Number(values.pricePerKg) !== original.pricePerKg)
    body.pricePerKg = Number(values.pricePerKg);
  if (Number(values.minOrderKg) !== original.minOrderKg)
    body.minOrderKg = Number(values.minOrderKg);
  if (Number(values.deliveryCharge) !== original.deliveryCharge) {
    body.deliveryCharge = Number(values.deliveryCharge);
  }

  return body;
}
