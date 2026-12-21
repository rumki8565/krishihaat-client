"use client";

import { useState } from "react";
import { Receipt, Wallet } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { DataError, TableSkeleton } from "@/components/dashboard/data-state";
import { FilterTabs } from "@/components/dashboard/filter-tabs";
import { StatCard } from "@/components/dashboard/stat-card";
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
import type { PaymentRecordStatus } from "@/types/order";

type StatusFilter = "all" | PaymentRecordStatus;

interface TransactionsResponse {
  success: boolean;
  payments: Payment[];
  totalValidRevenue: number;
}

export function TransactionsView(): React.JSX.Element {
  const { t, language } = useLanguage();
  const [status, setStatus] = useState<StatusFilter>("all");
  const transactions = useAuthedData<TransactionsResponse>(
    status === "all"
      ? "/api/admin/payments"
      : `/api/admin/payments?status=${status}`,
  );

  const options: { value: StatusFilter; label: string }[] = [
    { value: "all", label: t("user.orders.filter.all") },
    { value: "VALID", label: t("status.record.valid") },
    { value: "FAILED", label: t("status.record.failed") },
    { value: "CANCELLED", label: t("status.record.cancelled") },
  ];

  function renderBody(): React.JSX.Element {
    if (transactions.state.status === "loading") {
      return <TableSkeleton />;
    }
    if (transactions.state.status === "error") {
      return <DataError onRetry={transactions.reload} />;
    }

    const { payments, totalValidRevenue } = transactions.state.data;

    return (
      <div className="space-y-6">
        <div className="max-w-sm">
          <StatCard
            icon={Wallet}
            label={t("tx.totalValid")}
            value={formatBdt(totalValidRevenue, language)}
          />
        </div>

        <div>
          <FilterTabs
            options={options}
            value={status}
            onChange={setStatus}
            label={t("table.status")}
          />

          {payments.length === 0 ? (
            <EmptyState
              icon={Receipt}
              title={t("tx.empty")}
              hint={t("tx.emptyHint")}
            />
          ) : (
            <>
              <div className="hidden rounded-xl border bg-card lg:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t("table.tranId")}</TableHead>
                      <TableHead>{t("table.buyer")}</TableHead>
                      <TableHead>{t("table.operator")}</TableHead>
                      <TableHead>{t("table.crop")}</TableHead>
                      <TableHead>{t("table.amount")}</TableHead>
                      <TableHead>{t("table.method")}</TableHead>
                      <TableHead>{t("table.status")}</TableHead>
                      <TableHead>{t("table.date")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payments.map((payment: Payment) => (
                      <TableRow key={payment._id}>
                        <TableCell>
                          <span className="font-mono text-xs">
                            {payment.tranId}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span
                            className="block max-w-44 truncate"
                            title={payment.buyerEmail}
                          >
                            {payment.buyerEmail}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span
                            className="block max-w-44 truncate"
                            title={payment.operatorEmail}
                          >
                            {payment.operatorEmail}
                          </span>
                        </TableCell>
                        <TableCell>{payment.cropName}</TableCell>
                        <TableCell className="font-semibold">
                          {formatBdt(payment.amount, language)}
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

              <div className="space-y-4 lg:hidden">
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
                    <div className="space-y-1 text-sm">
                      <p className="truncate">
                        <span className="text-muted-foreground">
                          {t("table.buyer")}:{" "}
                        </span>
                        {payment.buyerEmail}
                      </p>
                      <p className="truncate">
                        <span className="text-muted-foreground">
                          {t("table.operator")}:{" "}
                        </span>
                        {payment.operatorEmail}
                      </p>
                      <p>
                        <span className="text-muted-foreground">
                          {t("table.method")}:{" "}
                        </span>
                        {payment.cardType ?? "—"}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <p className="break-all font-mono text-xs text-muted-foreground">
                        {payment.tranId}
                      </p>
                      <p className="font-bold text-primary">
                        {formatBdt(payment.amount, language)}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title={t("tx.title")} description={t("tx.subtitle")} />
      {renderBody()}
    </div>
  );
}
