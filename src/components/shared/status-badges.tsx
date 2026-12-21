"use client";

import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/providers/language-provider";
import type { TranslationKey } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";
import type { BatchStatus } from "@/types/batch";
import type {
  OrderPaymentStatus,
  OrderStatus,
  PaymentRecordStatus,
} from "@/types/order";

type Tone = "sky" | "amber" | "emerald" | "orange" | "red" | "slate" | "violet";

const TONE_CLASSES: Record<Tone, string> = {
  sky: "bg-sky-100 text-sky-900 dark:bg-sky-900/40 dark:text-sky-200",
  amber: "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200",
  emerald:
    "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200",
  orange:
    "bg-orange-100 text-orange-900 dark:bg-orange-900/40 dark:text-orange-200",
  red: "bg-red-100 text-red-900 dark:bg-red-900/40 dark:text-red-200",
  slate: "bg-slate-200 text-slate-800 dark:bg-slate-700/60 dark:text-slate-200",
  violet:
    "bg-violet-100 text-violet-900 dark:bg-violet-900/40 dark:text-violet-200",
};

const ORDER_STATUS: Record<OrderStatus, { tone: Tone; label: TranslationKey }> =
  {
    pending: { tone: "slate", label: "status.order.pending" },
    confirmed: { tone: "sky", label: "status.order.confirmed" },
    dispatched: { tone: "amber", label: "status.order.dispatched" },
    delivered: { tone: "emerald", label: "status.order.delivered" },
    failed: { tone: "red", label: "status.order.failed" },
    cancelled: { tone: "orange", label: "status.order.cancelled" },
  };

const PAYMENT_STATUS: Record<
  OrderPaymentStatus,
  { tone: Tone; label: TranslationKey }
> = {
  unpaid: { tone: "slate", label: "status.payment.unpaid" },
  paid: { tone: "emerald", label: "status.payment.paid" },
  refund_pending: { tone: "violet", label: "status.payment.refund_pending" },
};

const BATCH_STATUS: Record<BatchStatus, { tone: Tone; label: TranslationKey }> =
  {
    open: { tone: "sky", label: "batchStatus.open" },
    dispatched: { tone: "amber", label: "batchStatus.dispatched" },
    delivered: { tone: "emerald", label: "batchStatus.delivered" },
    cancelled: { tone: "orange", label: "batchStatus.cancelled" },
  };

const RECORD_STATUS: Record<
  PaymentRecordStatus,
  { tone: Tone; label: TranslationKey }
> = {
  VALID: { tone: "emerald", label: "status.record.valid" },
  FAILED: { tone: "red", label: "status.record.failed" },
  CANCELLED: { tone: "orange", label: "status.record.cancelled" },
};

function StatusBadge({
  tone,
  label,
}: {
  tone: Tone;
  label: string;
}): React.JSX.Element {
  return (
    <Badge
      variant="secondary"
      className={cn("whitespace-nowrap font-medium", TONE_CLASSES[tone])}
    >
      {label}
    </Badge>
  );
}

export function OrderStatusBadge({
  status,
}: {
  status: OrderStatus;
}): React.JSX.Element {
  const { t } = useLanguage();
  const item = ORDER_STATUS[status];
  return <StatusBadge tone={item.tone} label={t(item.label)} />;
}

export function PaymentStatusBadge({
  status,
}: {
  status: OrderPaymentStatus;
}): React.JSX.Element {
  const { t } = useLanguage();
  const item = PAYMENT_STATUS[status];
  return <StatusBadge tone={item.tone} label={t(item.label)} />;
}

export function BatchStatusBadge({
  status,
}: {
  status: BatchStatus;
}): React.JSX.Element {
  const { t } = useLanguage();
  const item = BATCH_STATUS[status];
  return <StatusBadge tone={item.tone} label={t(item.label)} />;
}

export function RecordStatusBadge({
  status,
}: {
  status: PaymentRecordStatus;
}): React.JSX.Element {
  const { t } = useLanguage();
  const item = RECORD_STATUS[status];
  return <StatusBadge tone={item.tone} label={t(item.label)} />;
}

export function ActiveBadge({
  active,
}: {
  active: boolean;
}): React.JSX.Element {
  const { t } = useLanguage();
  return (
    <StatusBadge
      tone={active ? "emerald" : "slate"}
      label={active ? t("status.active") : t("status.inactive")}
    />
  );
}

export function VerifiedBadge({
  verified,
}: {
  verified: boolean;
}): React.JSX.Element {
  const { t } = useLanguage();
  return (
    <StatusBadge
      tone={verified ? "emerald" : "amber"}
      label={verified ? t("users.verified") : t("users.unverified")}
    />
  );
}
