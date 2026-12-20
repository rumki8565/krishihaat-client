"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ShoppingBasket } from "lucide-react";
import { toast } from "sonner";
import { FormField } from "@/components/auth/form-field";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/components/providers/language-provider";
import type { Language, TranslationKey } from "@/i18n/dictionaries";
import { ApiError } from "@/lib/api";
import { DISTRICTS } from "@/lib/districts";
import { fillTemplate, formatBdt, formatNumber } from "@/lib/format";
import { apiFetchAuth } from "@/lib/token";
import { isValidBdPhone, normalizePhone } from "@/lib/validation";
import type { Batch } from "@/types/batch";

export interface BuyerInfo {
  name: string;
  email: string;
  phone: string;
  district: string;
  address: string;
}

interface FormValues {
  phone: string;
  district: string;
  address: string;
  quantity: string;
}

interface FieldError {
  key: TranslationKey;
  params?: Record<string, string>;
}

interface FormErrors {
  phone?: FieldError;
  district?: FieldError;
  address?: FieldError;
  quantity?: FieldError;
}

interface CreateOrderResponse {
  success: boolean;
  gatewayUrl: string;
}

const SELECT_CLASS =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive";

function validateOrder(
  values: FormValues,
  batch: Batch,
  language: Language,
): FormErrors {
  const errors: FormErrors = {};

  if (!isValidBdPhone(values.phone)) {
    errors.phone = { key: "auth.err.phone" };
  }
  if (!DISTRICTS.includes(values.district)) {
    errors.district = { key: "auth.err.district" };
  }
  if (values.address.trim().length < 5) {
    errors.address = { key: "order.err.address" };
  }

  const raw: string = values.quantity.trim();
  if (raw === "") {
    errors.quantity = { key: "order.err.qtyRequired" };
  } else {
    const quantity: number = Number(raw);
    if (!Number.isInteger(quantity)) {
      errors.quantity = { key: "order.err.qtyWhole" };
    } else if (quantity < batch.minOrderKg) {
      errors.quantity = {
        key: "order.err.qtyMin",
        params: { min: formatNumber(batch.minOrderKg, language) },
      };
    } else if (quantity > batch.availableKg) {
      errors.quantity = {
        key: "order.err.qtyMax",
        params: { max: formatNumber(batch.availableKg, language) },
      };
    }
  }

  return errors;
}

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

interface OrderFormProps {
  batch: Batch;
  buyer: BuyerInfo;
}

function OrderForm({ batch, buyer }: OrderFormProps): React.JSX.Element {
  const router = useRouter();
  const { t, language } = useLanguage();

  const [values, setValues] = useState<FormValues>({
    phone: buyer.phone,
    district: DISTRICTS.includes(buyer.district) ? buyer.district : "",
    address: buyer.address,
    quantity: String(batch.minOrderKg),
  });
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [redirecting, setRedirecting] = useState<boolean>(false);

  // coming back from the payment page with the browser's Back button
  useEffect((): (() => void) => {
    function handlePageShow(event: PageTransitionEvent): void {
      if (event.persisted) {
        setSubmitting(false);
        setRedirecting(false);
      }
    }
    window.addEventListener("pageshow", handlePageShow);
    return (): void => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  const errors: FormErrors = validateOrder(values, batch, language);

  function errorText(error: FieldError | undefined): string | undefined {
    if (!submitted || !error) {
      return undefined;
    }
    return fillTemplate(t(error.key), error.params ?? {});
  }

  // the live price summary (display only: the server calculates the real total)
  const quantity: number = Number(values.quantity);
  const quantityOk: boolean =
    values.quantity.trim() !== "" &&
    Number.isInteger(quantity) &&
    quantity >= 1;
  const subtotal: number = quantityOk
    ? roundMoney(quantity * batch.pricePerKg)
    : 0;
  const total: number = quantityOk
    ? roundMoney(subtotal + batch.deliveryCharge)
    : 0;

  function update(key: keyof FormValues, value: string): void {
    setValues(
      (current: FormValues): FormValues => ({ ...current, [key]: value }),
    );
  }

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
      const data: CreateOrderResponse = await apiFetchAuth<CreateOrderResponse>(
        "/api/orders",
        {
          method: "POST",
          body: {
            batchId: batch._id,
            buyerPhone: normalizePhone(values.phone),
            deliveryAddress: values.address.trim(),
            deliveryDistrict: values.district,
            quantityKg: quantity,
          },
        },
      );
      setRedirecting(true);
      window.location.assign(data.gatewayUrl);
    } catch (error) {
      setSubmitting(false);
      if (error instanceof ApiError && error.status === 401) {
        toast.error(t("order.toast.loginAgain"));
        router.push(
          `/login?redirect=${encodeURIComponent(`/batches/${batch._id}`)}`,
        );
        return;
      }
      toast.error(
        error instanceof ApiError ? error.message : t("order.toast.failed"),
      );
      // the stock may have changed: reload the batch data on the page
      router.refresh();
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="order-name" label={t("order.form.name")}>
          <Input
            id="order-name"
            value={buyer.name}
            readOnly
            className="bg-muted"
          />
        </FormField>
        <FormField id="order-email" label={t("order.form.email")}>
          <Input
            id="order-email"
            value={buyer.email}
            readOnly
            className="bg-muted"
          />
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="order-phone"
          label={t("order.form.phone")}
          error={errorText(errors.phone)}
        >
          <Input
            id="order-phone"
            type="tel"
            autoComplete="tel"
            placeholder="01XXXXXXXXX"
            value={values.phone}
            aria-invalid={submitted && Boolean(errors.phone)}
            onChange={(event): void => update("phone", event.target.value)}
          />
        </FormField>

        <FormField
          id="order-district"
          label={t("order.form.district")}
          error={errorText(errors.district)}
        >
          <select
            id="order-district"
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
      </div>

      <FormField
        id="order-address"
        label={t("order.form.address")}
        error={errorText(errors.address)}
      >
        <Textarea
          id="order-address"
          rows={3}
          autoComplete="street-address"
          value={values.address}
          aria-invalid={submitted && Boolean(errors.address)}
          onChange={(event): void => update("address", event.target.value)}
        />
      </FormField>

      <FormField
        id="order-quantity"
        label={t("order.form.quantity")}
        error={errorText(errors.quantity)}
      >
        <Input
          id="order-quantity"
          type="number"
          inputMode="numeric"
          min={batch.minOrderKg}
          max={batch.availableKg}
          step={1}
          value={values.quantity}
          aria-invalid={submitted && Boolean(errors.quantity)}
          onChange={(event): void => update("quantity", event.target.value)}
        />
        <p className="text-xs text-muted-foreground">
          {fillTemplate(t("order.form.quantityHint"), {
            min: formatNumber(batch.minOrderKg, language),
            max: formatNumber(batch.availableKg, language),
          })}
        </p>
      </FormField>

      <div
        className="space-y-2 rounded-lg border bg-secondary/50 p-4 text-sm"
        aria-live="polite"
      >
        <p className="font-semibold">{t("order.summary.title")}</p>
        <div className="flex items-center justify-between gap-4">
          <span className="text-muted-foreground">
            {quantityOk
              ? fillTemplate(t("order.summary.items"), {
                  kg: formatNumber(quantity, language),
                  price: formatBdt(batch.pricePerKg, language),
                })
              : "—"}
          </span>
          <span>{quantityOk ? formatBdt(subtotal, language) : "—"}</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-muted-foreground">
            {t("order.summary.delivery")}
          </span>
          <span>{formatBdt(batch.deliveryCharge, language)}</span>
        </div>
        <div className="flex items-center justify-between gap-4 border-t pt-2 text-base font-bold">
          <span>{t("order.summary.total")}</span>
          <span className="text-primary">
            {quantityOk ? formatBdt(total, language) : "—"}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          {t("order.summary.note")}
        </p>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? <Loader2 className="size-4 animate-spin" /> : null}
        {redirecting ? t("order.form.redirecting") : t("order.form.submit")}
      </Button>
    </form>
  );
}

export function OrderDialog({
  batch,
  buyer,
}: OrderFormProps): React.JSX.Element {
  const { t } = useLanguage();
  const [open, setOpen] = useState<boolean>(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="w-full">
          <ShoppingBasket className="size-5" />
          {t("order.button")}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("order.form.title")}</DialogTitle>
          <DialogDescription>{t("order.form.subtitle")}</DialogDescription>
        </DialogHeader>
        <OrderForm batch={batch} buyer={buyer} />
      </DialogContent>
    </Dialog>
  );
}
