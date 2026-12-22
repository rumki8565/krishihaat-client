"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { OrderSummaryCard } from "@/components/payment/order-summary-card";
import { ResultShell } from "@/components/payment/result-shell";
import { AuthGuard } from "@/components/shared/auth-guard";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import { apiFetchAuth } from "@/lib/token";
import type { Order } from "@/types/order";
import { useToastOnce } from "@/hooks/use-toast-once";

interface PaymentSuccessViewProps {
  tranId: string;
  sessionId: string;
}

type View =
  | { kind: "loading" }
  | { kind: "error" }
  | { kind: "confirmed" | "sold_out" | "pending"; order: Order };

async function loadPaymentResult(
  tranId: string,
  sessionId: string,
): Promise<Order> {
  if (tranId === "") {
    throw new Error("Missing transaction id");
  }
  // the server verifies the payment with Stripe and updates the order
  if (sessionId.startsWith("cs_")) {
    await apiFetchAuth<unknown>("/api/payments/confirm", {
      method: "POST",
      body: { sessionId },
    });
  }
  const data = await apiFetchAuth<{ success: boolean; order: Order }>(
    `/api/orders/tran/${encodeURIComponent(tranId)}`,
  );
  return data.order;
}

function PaymentActions(): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button asChild>
        <Link href="/dashboard/user/orders">{t("pay.viewOrders")}</Link>
      </Button>
      <Button variant="outline" asChild>
        <Link href="/batches">{t("pay.browse")}</Link>
      </Button>
    </div>
  );
}

function SuccessContent({
  tranId,
  sessionId,
}: PaymentSuccessViewProps): React.JSX.Element {
  const router = useRouter();
  const { t } = useLanguage();
  const [view, setView] = useState<View>({ kind: "loading" });
  const [attempt, setAttempt] = useState<number>(0);

  useEffect((): (() => void) => {
    let active = true;

    loadPaymentResult(tranId, sessionId)
      .then((order: Order): void => {
        if (!active) {
          return;
        }
        if (order.paymentStatus === "paid") {
          setView({ kind: "confirmed", order });
        } else if (order.paymentStatus === "refund_pending") {
          setView({ kind: "sold_out", order });
        } else if (order.status === "failed") {
          router.replace(
            `/payment/fail?tranId=${encodeURIComponent(order.tranId)}&batchId=${encodeURIComponent(order.batchId)}`,
          );
        } else {
          setView({ kind: "pending", order });
        }
      })
      .catch((): void => {
        if (active) {
          setView({ kind: "error" });
        }
      });

    return (): void => {
      active = false;
    };
  }, [tranId, sessionId, attempt, router]);

  const toastInfo: {
    kind: "success" | "warning" | "error" | null;
    message: string;
  } =
    view.kind === "confirmed"
      ? { kind: "success", message: t("pay.success.title") }
      : view.kind === "sold_out"
        ? { kind: "warning", message: t("pay.soldOut.title") }
        : view.kind === "error"
          ? { kind: "error", message: t("pay.error.title") }
          : { kind: null, message: "" };
  useToastOnce(toastInfo.kind, toastInfo.message);

  function retry(): void {
    setView({ kind: "loading" });
    setAttempt((current: number): number => current + 1);
  }

  if (view.kind === "loading") {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-center">
        <Loader2 className="size-10 animate-spin text-primary" />
        <p className="font-medium">{t("pay.checking")}</p>
        <p className="text-sm text-muted-foreground">{t("pay.checkingHint")}</p>
      </div>
    );
  }

  if (view.kind === "error") {
    return (
      <ResultShell
        icon={AlertTriangle}
        tone="warning"
        title={t("pay.error.title")}
        text={t("pay.error.text")}
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={retry}>
            <RefreshCw className="size-4" />
            {t("pay.retry")}
          </Button>
          <Button variant="outline" asChild>
            <Link href="/dashboard/user/orders">{t("pay.viewOrders")}</Link>
          </Button>
        </div>
      </ResultShell>
    );
  }

  if (view.kind === "pending") {
    return (
      <ResultShell
        icon={Clock}
        tone="warning"
        title={t("pay.pending.title")}
        text={t("pay.pending.text")}
      >
        <OrderSummaryCard order={view.order} />
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={retry}>
            <RefreshCw className="size-4" />
            {t("pay.retry")}
          </Button>
          <Button variant="outline" asChild>
            <Link href="/dashboard/user/orders">{t("pay.viewOrders")}</Link>
          </Button>
        </div>
      </ResultShell>
    );
  }

  if (view.kind === "sold_out") {
    return (
      <ResultShell
        icon={AlertTriangle}
        tone="warning"
        title={t("pay.soldOut.title")}
        text={t("pay.soldOut.text")}
      >
        <OrderSummaryCard order={view.order} />
        <PaymentActions />
      </ResultShell>
    );
  }

  return (
    <ResultShell
      icon={CheckCircle2}
      tone="success"
      title={t("pay.success.title")}
      text={t("pay.success.text")}
    >
      <OrderSummaryCard order={view.order} />
      <PaymentActions />
    </ResultShell>
  );
}

export function PaymentSuccessView({
  tranId,
  sessionId,
}: PaymentSuccessViewProps): React.JSX.Element {
  return (
    <AuthGuard allowedRoles={["user"]}>
      <main className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
        <SuccessContent tranId={tranId} sessionId={sessionId} />
      </main>
    </AuthGuard>
  );
}
