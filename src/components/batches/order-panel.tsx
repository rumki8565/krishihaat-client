"use client";

import Link from "next/link";
import { LogIn, ShoppingBasket } from "lucide-react";
import { OrderDialog } from "@/components/batches/order-dialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/components/providers/language-provider";
import type { TranslationKey } from "@/i18n/dictionaries";
import { useSession } from "@/lib/auth-client";
import { getOrderBlockReason, type OrderBlockReason } from "@/lib/batch-status";
import { toRole } from "@/lib/roles";
import type { Batch } from "@/types/batch";

const REASON_LABELS: Record<OrderBlockReason, TranslationKey> = {
  soldOut: "order.reason.soldOut",
  closed: "order.reason.closed",
  harvestPassed: "order.reason.harvestPassed",
};

function DisabledOrder({ note }: { note: string }): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <div className="space-y-2">
      <Button size="lg" className="w-full" disabled>
        <ShoppingBasket className="size-5" />
        {t("order.button")}
      </Button>
      <p role="status" className="text-center text-sm text-muted-foreground">
        {note}
      </p>
    </div>
  );
}

export function OrderPanel({ batch }: { batch: Batch }): React.JSX.Element {
  const { t } = useLanguage();
  const { data: session, isPending } = useSession();

  // sold out, not open, or the harvest date has passed: nobody can order
  const reason: OrderBlockReason | null = getOrderBlockReason(batch);
  if (reason !== null) {
    return <DisabledOrder note={t(REASON_LABELS[reason])} />;
  }

  if (isPending) {
    return <Skeleton className="h-11 w-full" />;
  }

  // logged out: log in first, then come back to this page
  if (!session) {
    return (
      <Button size="lg" className="w-full" asChild>
        <Link
          href={`/login?redirect=${encodeURIComponent(`/batches/${batch._id}`)}`}
        >
          <LogIn className="size-5" />
          {t("order.loginToOrder")}
        </Link>
      </Button>
    );
  }

  // only buyers can order
  if (toRole(session.user.role) !== "user") {
    return <DisabledOrder note={t("order.onlyBuyers")} />;
  }

  return (
    <OrderDialog
      batch={batch}
      buyer={{
        name: session.user.name,
        email: session.user.email,
        phone: session.user.phone ?? "",
        district: session.user.district ?? "",
        address: session.user.address ?? "",
      }}
    />
  );
}
