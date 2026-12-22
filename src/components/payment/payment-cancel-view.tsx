"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Ban } from "lucide-react";
import { ResultShell } from "@/components/payment/result-shell";
import { AuthGuard } from "@/components/shared/auth-guard";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import { useToastOnce } from "@/hooks/use-toast-once";
import { getBatchHref } from "@/lib/payment";
import { apiFetchAuth } from "@/lib/token";

interface PaymentCancelViewProps {
  tranId: string;
  batchId: string;
}

interface CancelResponse {
  success: boolean;
  result: "confirmed" | "sold_out" | "failed" | "cancelled" | "pending";
}

function CancelContent({
  tranId,
  batchId,
}: PaymentCancelViewProps): React.JSX.Element {
  const router = useRouter();
  const { t } = useLanguage();
  useToastOnce("info", t("pay.cancel.title"));

  // tell the server the buyer cancelled; an order that is already paid goes to the success page
  useEffect((): (() => void) => {
    let active = true;

    if (tranId !== "") {
      apiFetchAuth<CancelResponse>("/api/payments/cancel", {
        method: "POST",
        body: { tranId },
      })
        .then((outcome: CancelResponse): void => {
          if (
            active &&
            (outcome.result === "confirmed" || outcome.result === "sold_out")
          ) {
            router.replace(
              `/payment/success?tranId=${encodeURIComponent(tranId)}`,
            );
          }
        })
        .catch((): void => undefined);
    }

    return (): void => {
      active = false;
    };
  }, [tranId, router]);

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
      <ResultShell
        icon={Ban}
        tone="neutral"
        title={t("pay.cancel.title")}
        text={t("pay.cancel.text")}
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href={getBatchHref(batchId)}>{t("pay.backToBatch")}</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/batches">{t("pay.browse")}</Link>
          </Button>
        </div>
      </ResultShell>
    </main>
  );
}

export function PaymentCancelView(
  props: PaymentCancelViewProps,
): React.JSX.Element {
  return (
    <AuthGuard allowedRoles={["user"]}>
      <CancelContent {...props} />
    </AuthGuard>
  );
}
