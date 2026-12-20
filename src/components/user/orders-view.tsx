"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FileDown, Loader2, SearchX, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/page-header";
import { DataError, TableSkeleton } from "@/components/dashboard/data-state";
import { EmptyState } from "@/components/shared/empty-state";
import { SafeImage } from "@/components/shared/safe-image";
import { StarRating } from "@/components/shared/star-rating";
import {
  OrderStatusBadge,
  PaymentStatusBadge,
} from "@/components/shared/status-badges";
import { ReviewDialog } from "@/components/user/review-dialog";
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
import type { TranslationKey } from "@/i18n/dictionaries";
import { formatBdt, formatDate, formatNumber } from "@/lib/format";
import { downloadInvoice } from "@/lib/invoice";
import type { Order } from "@/types/order";
import type { Review } from "@/types/review";

type StatusFilter =
  | "all"
  | "confirmed"
  | "dispatched"
  | "delivered"
  | "cancelled"
  | "failed";

const FILTERS: { value: StatusFilter; label: TranslationKey }[] = [
  { value: "all", label: "user.orders.filter.all" },
  { value: "confirmed", label: "status.order.confirmed" },
  { value: "dispatched", label: "status.order.dispatched" },
  { value: "delivered", label: "status.order.delivered" },
  { value: "cancelled", label: "status.order.cancelled" },
  { value: "failed", label: "status.order.failed" },
];

interface OrdersResponse {
  success: boolean;
  orders: Order[];
}

interface MyReviewsResponse {
  success: boolean;
  reviews: Review[];
}

interface OrderActionsProps {
  order: Order;
  review: Review | undefined;
  busy: boolean;
  onInvoice: (order: Order) => void;
  onReviewSaved: () => void;
}

function OrderActions({
  order,
  review,
  busy,
  onInvoice,
  onReviewSaved,
}: OrderActionsProps): React.JSX.Element {
  const { t } = useLanguage();
  const canInvoice: boolean = order.paymentStatus === "paid";
  const canReview: boolean = order.status === "delivered";

  if (!canInvoice && !canReview) {
    return <span className="text-muted-foreground">—</span>;
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {canInvoice ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={busy}
          onClick={(): void => onInvoice(order)}
        >
          {busy ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <FileDown className="size-4" />
          )}
          {t("orders.invoice")}
        </Button>
      ) : null}
      {canReview ? (
        review ? (
          <span title={t("orders.reviewed")}>
            <StarRating rating={review.rating} />
          </span>
        ) : (
          <ReviewDialog order={order} onSaved={onReviewSaved} />
        )
      ) : null}
    </div>
  );
}

export function OrdersView(): React.JSX.Element {
  const { t, language } = useLanguage();
  const orders = useAuthedData<OrdersResponse>("/api/orders/my");
  const reviews = useAuthedData<MyReviewsResponse>("/api/reviews/my");
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [busyId, setBusyId] = useState<string | null>(null);

  // a failed reviews request must not hide the orders, so it simply counts as "no reviews"
  const reviewByOrder = useMemo((): Map<string, Review> => {
    const list: Review[] =
      reviews.state.status === "ready" ? reviews.state.data.reviews : [];
    return new Map(
      list.map((review: Review): [string, Review] => [review.orderId, review]),
    );
  }, [reviews.state]);

  async function handleInvoice(order: Order): Promise<void> {
    setBusyId(order._id);
    try {
      await downloadInvoice(order);
    } catch {
      toast.error(t("orders.invoice.failed"));
    } finally {
      setBusyId(null);
    }
  }

  function renderBody(): React.JSX.Element {
    if (orders.state.status === "loading") {
      return <TableSkeleton />;
    }
    if (orders.state.status === "error") {
      return <DataError onRetry={orders.reload} />;
    }

    const list: Order[] = orders.state.data.orders;
    if (list.length === 0) {
      return (
        <EmptyState
          icon={ShoppingBag}
          title={t("user.orders.empty")}
          hint={t("user.orders.emptyHint")}
        >
          <Button asChild>
            <Link href="/batches">{t("hero.browse")}</Link>
          </Button>
        </EmptyState>
      );
    }

    const visible: Order[] =
      filter === "all"
        ? list
        : list.filter((order: Order): boolean => order.status === filter);

    return (
      <div>
        <div
          className="mb-5 flex flex-wrap gap-2"
          role="group"
          aria-label={t("table.status")}
        >
          {FILTERS.map((item) => {
            const count: number =
              item.value === "all"
                ? list.length
                : list.filter(
                    (order: Order): boolean => order.status === item.value,
                  ).length;
            const active: boolean = filter === item.value;
            return (
              <Button
                key={item.value}
                type="button"
                size="sm"
                variant={active ? "default" : "outline"}
                aria-pressed={active}
                onClick={(): void => setFilter(item.value)}
              >
                {t(item.label)}
                <span className="opacity-70">
                  ({formatNumber(count, language)})
                </span>
              </Button>
            );
          })}
        </div>

        {visible.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title={t("user.orders.emptyFiltered")}
            hint={t("user.orders.emptyFilteredHint")}
          />
        ) : (
          <>
            <div className="hidden rounded-xl border bg-card md:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("table.batch")}</TableHead>
                    <TableHead>{t("table.farm")}</TableHead>
                    <TableHead>{t("table.kg")}</TableHead>
                    <TableHead>{t("table.amount")}</TableHead>
                    <TableHead>{t("table.harvest")}</TableHead>
                    <TableHead>{t("table.status")}</TableHead>
                    <TableHead>{t("table.payment")}</TableHead>
                    <TableHead>{t("table.actions")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visible.map((order: Order) => (
                    <TableRow key={order._id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <SafeImage
                            src={order.image}
                            alt={order.batchTitle}
                            className="size-12 shrink-0 rounded-lg"
                          />
                          <div className="min-w-0">
                            <Link
                              href={`/batches/${order.batchId}`}
                              className="line-clamp-2 block max-w-56 whitespace-normal font-medium hover:text-primary hover:underline"
                            >
                              {order.batchTitle}
                            </Link>
                            <p className="text-xs text-primary">
                              {order.cropName}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{order.farmName}</TableCell>
                      <TableCell>
                        {formatNumber(order.quantityKg, language)}
                      </TableCell>
                      <TableCell className="font-semibold">
                        {formatBdt(order.totalAmount, language)}
                      </TableCell>
                      <TableCell>
                        {formatDate(order.harvestDate, language)}
                      </TableCell>
                      <TableCell>
                        <OrderStatusBadge status={order.status} />
                      </TableCell>
                      <TableCell>
                        <PaymentStatusBadge status={order.paymentStatus} />
                      </TableCell>
                      <TableCell>
                        <OrderActions
                          order={order}
                          review={reviewByOrder.get(order._id)}
                          busy={busyId === order._id}
                          onInvoice={(target: Order): void => {
                            void handleInvoice(target);
                          }}
                          onReviewSaved={reviews.refresh}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="space-y-4 md:hidden">
              {visible.map((order: Order) => (
                <article
                  key={order._id}
                  className="space-y-3 rounded-xl border bg-card p-4 shadow-sm"
                >
                  <div className="flex gap-3">
                    <SafeImage
                      src={order.image}
                      alt={order.batchTitle}
                      className="size-16 shrink-0 rounded-lg"
                    />
                    <div className="min-w-0">
                      <Link
                        href={`/batches/${order.batchId}`}
                        className="line-clamp-2 block font-semibold hover:text-primary hover:underline"
                      >
                        {order.batchTitle}
                      </Link>
                      <p className="text-sm text-primary">{order.cropName}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {order.farmName}
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-3 gap-2 text-sm">
                    <div>
                      <dt className="text-xs text-muted-foreground">
                        {t("table.kg")}
                      </dt>
                      <dd className="font-medium">
                        {formatNumber(order.quantityKg, language)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">
                        {t("table.amount")}
                      </dt>
                      <dd className="font-semibold">
                        {formatBdt(order.totalAmount, language)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">
                        {t("table.harvest")}
                      </dt>
                      <dd className="font-medium">
                        {formatDate(order.harvestDate, language)}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap gap-2">
                    <OrderStatusBadge status={order.status} />
                    <PaymentStatusBadge status={order.paymentStatus} />
                  </div>

                  <OrderActions
                    order={order}
                    review={reviewByOrder.get(order._id)}
                    busy={busyId === order._id}
                    onInvoice={(target: Order): void => {
                      void handleInvoice(target);
                    }}
                    onReviewSaved={reviews.refresh}
                  />
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title={t("user.orders.title")}
        description={t("user.orders.subtitle")}
      />
      {renderBody()}
    </div>
  );
}
