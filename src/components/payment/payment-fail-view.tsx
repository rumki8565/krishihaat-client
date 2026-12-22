"use client";

import Link from "next/link";
import { XCircle } from "lucide-react";
import { ResultShell } from "@/components/payment/result-shell";
import { AuthGuard } from "@/components/shared/auth-guard";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import { useToastOnce } from "@/hooks/use-toast-once";
import { getBatchHref } from "@/lib/payment";

function FailContent({ batchId }: { batchId: string }): React.JSX.Element {
  const { t } = useLanguage();
  useToastOnce("error", t("pay.fail.title"));

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
      <ResultShell
        icon={XCircle}
        tone="danger"
        title={t("pay.fail.title")}
        text={t("pay.fail.text")}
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

export function PaymentFailView({
  batchId,
}: {
  batchId: string;
}): React.JSX.Element {
  return (
    <AuthGuard allowedRoles={["user"]}>
      <FailContent batchId={batchId} />
    </AuthGuard>
  );
}
