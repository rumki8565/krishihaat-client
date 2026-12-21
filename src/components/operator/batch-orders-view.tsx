"use client";

import Link from "next/link";
import {
  ArrowLeft,
  PackageSearch,
  Package,
  PackageCheck,
  ShoppingBag,
  Wallet,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import {
  DataError,
  StatGridSkeleton,
  TableSkeleton,
} from "@/components/dashboard/data-state";
import { StatCard } from "@/components/dashboard/stat-card";
import { EmptyState } from "@/components/shared/empty-state";
import {
  BatchStatusBadge,
  OrderStatusBadge,
  PaymentStatusBadge,
} from "@/components/shared/status-badges";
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
import { formatBdt, formatNumber } from "@/lib/format";
import type { BatchOrdersResponse } from "@/types/batch-orders";
import type { Order } from "@/types/order";

export function BatchOrdersView({
  batchId,
}: {
  batchId: string;
}): React.JSX.Element {
  const { t, language } = useLanguage();
  const { state, reload } = useAuthedData<BatchOrdersResponse>(
    `/api/batches/${encodeURIComponent(batchId)}/orders`,
  );

  const backButton: React.JSX.Element = (
    <Button variant="outline" size="sm" asChild>
      <Link href="/dashboard/operator/my-batches">
        <ArrowLeft className="size-4" />
        {t("batchOrders.back")}
      </Link>
    </Button>
  );

  if (state.status === "loading") {
    return (
      <div className="space-y-6">
        <PageHeader title={t("batchOrders.title")} actions={backButton} />
        <StatGridSkeleton count={4} />
        <TableSkeleton />
      </div>
    );
  }

  if (state.status === "error") {
    // a batch that does not exist, or belongs to another operator
    if (state.httpStatus === 404 || state.httpStatus === 400) {
      return (
        <div>
          <PageHeader title={t("batchOrders.title")} actions={backButton} />
          <EmptyState
            icon={PackageSearch}
            title={t("batchOrders.notFound")}
            hint={t("batchOrders.notFoundHint")}
          />
        </div>
      );
    }
    return (
      <div>
        <PageHeader title={t("batchOrders.title")} actions={backButton} />
        <DataError onRetry={reload} />
      </div>
    );
  }

  const { batch, orders, summary } = state.data;

  return (
    <div className="space-y-6">
      <PageHeader
        title={batch.title}
        description={`${t("batchOrders.title")} · ${batch.cropName}`}
        actions={
          <>
            <BatchStatusBadge status={batch.status} />
            {backButton}
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={ShoppingBag}
          label={t("batchOrders.summary.orders")}
          value={formatNumber(summary.totalOrders, language)}
        />
        <StatCard
          icon={PackageCheck}
          label={t("batchOrders.summary.sold")}
          value={`${formatNumber(summary.kgSold, language)} ${t("unit.kg")}`}
        />
        <StatCard
          icon={Package}
          label={t("batchOrders.summary.left")}
          value={`${formatNumber(summary.kgLeft, language)} ${t("unit.kg")}`}
        />
        <StatCard
          icon={Wallet}
          label={t("batchOrders.summary.revenue")}
          value={formatBdt(summary.revenue, language)}
        />
      </div>

      {orders.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title={t("batchOrders.empty")}
          hint={t("batchOrders.emptyHint")}
        />
      ) : (
        <>
          <div className="hidden rounded-xl border bg-card md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("table.buyer")}</TableHead>
                  <TableHead>{t("table.phone")}</TableHead>
                  <TableHead>{t("table.district")}</TableHead>
                  <TableHead>{t("table.address")}</TableHead>
                  <TableHead>{t("table.kg")}</TableHead>
                  <TableHead>{t("table.amount")}</TableHead>
                  <TableHead>{t("table.status")}</TableHead>
                  <TableHead>{t("table.payment")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order: Order) => (
                  <TableRow key={order._id}>
                    <TableCell>
                      <p className="font-medium">{order.buyerName}</p>
                      <p className="text-xs text-muted-foreground">
                        {order.buyerEmail}
                      </p>
                    </TableCell>
                    <TableCell>{order.buyerPhone}</TableCell>
                    <TableCell>{order.deliveryDistrict}</TableCell>
                    <TableCell className="max-w-56 whitespace-normal">
                      {order.deliveryAddress}
                    </TableCell>
                    <TableCell>
                      {formatNumber(order.quantityKg, language)}
                    </TableCell>
                    <TableCell className="font-semibold">
                      {formatBdt(order.totalAmount, language)}
                    </TableCell>
                    <TableCell>
                      <OrderStatusBadge status={order.status} />
                    </TableCell>
                    <TableCell>
                      <PaymentStatusBadge status={order.paymentStatus} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="space-y-4 md:hidden">
            {orders.map((order: Order) => (
              <article
                key={order._id}
                className="space-y-3 rounded-xl border bg-card p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold">{order.buyerName}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {order.buyerEmail}
                    </p>
                    <p className="text-sm">{order.buyerPhone}</p>
                  </div>
                  <p className="font-bold text-primary">
                    {formatBdt(order.totalAmount, language)}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">
                  {order.deliveryAddress}, {order.deliveryDistrict}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium">
                    {formatNumber(order.quantityKg, language)} {t("unit.kg")}
                  </span>
                  <OrderStatusBadge status={order.status} />
                  <PaymentStatusBadge status={order.paymentStatus} />
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
