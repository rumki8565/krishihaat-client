"use client";

import { SafeImage } from "@/components/shared/safe-image";
import {
  OrderStatusBadge,
  PaymentStatusBadge,
} from "@/components/shared/status-badges";
import { useLanguage } from "@/components/providers/language-provider";
import { formatBdt, formatDate, formatNumber } from "@/lib/format";
import type { Order } from "@/types/order";

interface Row {
  label: string;
  value: React.ReactNode;
}

export function OrderSummaryCard({
  order,
}: {
  order: Order;
}): React.JSX.Element {
  const { t, language } = useLanguage();

  const rows: Row[] = [
    { label: t("pay.field.batch"), value: order.batchTitle },
    { label: t("details.farm"), value: order.farmName },
    {
      label: t("pay.field.quantity"),
      value: `${formatNumber(order.quantityKg, language)} ${t("unit.kg")}`,
    },
    {
      label: t("details.pricePerKg"),
      value: formatBdt(order.pricePerKg, language),
    },
    {
      label: t("details.delivery"),
      value: formatBdt(order.deliveryCharge, language),
    },
    {
      label: t("order.summary.total"),
      value: (
        <span className="font-bold text-primary">
          {formatBdt(order.totalAmount, language)}
        </span>
      ),
    },
    {
      label: t("details.harvestDate"),
      value: formatDate(order.harvestDate, language),
    },
    {
      label: t("pay.field.orderStatus"),
      value: <OrderStatusBadge status={order.status} />,
    },
    {
      label: t("pay.field.paymentStatus"),
      value: <PaymentStatusBadge status={order.paymentStatus} />,
    },
    {
      label: t("pay.field.tranId"),
      value: (
        <span className="break-all font-mono text-xs">{order.tranId}</span>
      ),
    },
  ];

  return (
    <div className="overflow-hidden rounded-xl border bg-background text-left">
      <div className="flex items-center gap-4 border-b bg-muted/40 p-4">
        <SafeImage
          src={order.image}
          alt={order.batchTitle}
          className="size-16 shrink-0 rounded-lg"
        />
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {t("pay.field.batch")}
          </p>
          <p className="line-clamp-2 font-semibold">{order.batchTitle}</p>
          <p className="text-sm text-primary">{order.cropName}</p>
        </div>
      </div>
      <dl className="divide-y">
        {rows.map((row: Row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
          >
            <dt className="shrink-0 text-muted-foreground">{row.label}</dt>
            <dd className="min-w-0 text-right font-medium">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
