"use client";

import { CreditCard } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { DataError, TableSkeleton } from "@/components/dashboard/data-state";
import { EmptyState } from "@/components/shared/empty-state";
import { RecordStatusBadge } from "@/components/shared/status-badges";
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
import { formatBdt, formatDateTime } from "@/lib/format";
import type { Payment } from "@/types/payment";

interface PaymentsResponse {
  success: boolean;
  payments: Payment[];
}

export function PaymentsView(): React.JSX.Element {
  const { t, language } = useLanguage();
  const { state, reload } = useAuthedData<PaymentsResponse>("/api/payments/my");

  function renderBody(): React.JSX.Element {
    if (state.status === "loading") {
      return <TableSkeleton />;
    }
    if (state.status === "error") {
      return <DataError onRetry={reload} />;
    }

    const payments: Payment[] = state.data.payments;
    if (payments.length === 0) {
      return (
        <EmptyState
          icon={CreditCard}
          title={t("user.payments.empty")}
          hint={t("user.payments.emptyHint")}
        />
      );
    }

    return (
      <>
        <div className="hidden rounded-xl border bg-card md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("table.crop")}</TableHead>
                <TableHead>{t("table.amount")}</TableHead>
                <TableHead>{t("table.tranId")}</TableHead>
                <TableHead>{t("table.method")}</TableHead>
                <TableHead>{t("table.status")}</TableHead>
                <TableHead>{t("table.date")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((payment: Payment) => (
                <TableRow key={payment._id}>
                  <TableCell className="font-medium">
                    {payment.cropName}
                  </TableCell>
                  <TableCell className="font-semibold">
                    {formatBdt(payment.amount, language)}
                  </TableCell>
                  <TableCell>
                    <span className="font-mono text-xs">{payment.tranId}</span>
                  </TableCell>
                  <TableCell>{payment.cardType ?? "—"}</TableCell>
                  <TableCell>
                    <RecordStatusBadge status={payment.status} />
                  </TableCell>
                  <TableCell>
                    {formatDateTime(payment.createdAt, language)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="space-y-4 md:hidden">
          {payments.map((payment: Payment) => (
            <article
              key={payment._id}
              className="space-y-3 rounded-xl border bg-card p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold">{payment.cropName}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDateTime(payment.createdAt, language)}
                  </p>
                </div>
                <RecordStatusBadge status={payment.status} />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {t("table.method")}: {payment.cardType ?? "—"}
                </span>
                <span className="font-bold text-primary">
                  {formatBdt(payment.amount, language)}
                </span>
              </div>
              <p className="break-all font-mono text-xs text-muted-foreground">
                {payment.tranId}
              </p>
            </article>
          ))}
        </div>
      </>
    );
  }

  return (
    <div>
      <PageHeader
        title={t("user.payments.title")}
        description={t("user.payments.subtitle")}
      />
      {renderBody()}
    </div>
  );
}
