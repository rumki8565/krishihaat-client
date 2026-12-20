"use client";

import Link from "next/link";
import { Scale, ShoppingBag, Truck, Wallet } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { DataError, StatGridSkeleton } from "@/components/dashboard/data-state";
import { StatCard } from "@/components/dashboard/stat-card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import { useAuthedData } from "@/hooks/use-authed-data";
import { useSession } from "@/lib/auth-client";
import { fillTemplate, formatBdt, formatNumber } from "@/lib/format";
import type { UserStats } from "@/types/stats";

interface StatsResponse {
  success: boolean;
  stats: UserStats;
}

export function UserOverview(): React.JSX.Element {
  const { t, language } = useLanguage();
  const { data: session } = useSession();
  const { state, reload } = useAuthedData<StatsResponse>(
    "/api/orders/my/stats",
  );

  return (
    <div>
      <PageHeader
        title={t("user.overview.title")}
        description={fillTemplate(t("dash.welcome"), {
          name: session?.user.name ?? "",
        })}
      />

      {state.status === "loading" ? (
        <StatGridSkeleton count={4} />
      ) : state.status === "error" ? (
        <DataError onRetry={reload} />
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              icon={ShoppingBag}
              label={t("dash.stat.totalOrders")}
              value={formatNumber(state.data.stats.totalOrders, language)}
            />
            <StatCard
              icon={Truck}
              label={t("dash.stat.activeOrders")}
              value={formatNumber(state.data.stats.activeOrders, language)}
              hint={t("dash.stat.activeHint")}
            />
            <StatCard
              icon={Scale}
              label={t("dash.stat.kgPurchased")}
              value={`${formatNumber(state.data.stats.totalKgPurchased, language)} ${t("unit.kg")}`}
            />
            <StatCard
              icon={Wallet}
              label={t("dash.stat.totalSpent")}
              value={formatBdt(state.data.stats.totalSpent, language)}
            />
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-primary p-6 text-primary-foreground sm:flex-row sm:items-center sm:p-8">
            <div className="space-y-1">
              <h2 className="text-xl font-bold sm:text-2xl">
                {t("user.overview.cta.title")}
              </h2>
              <p className="text-primary-foreground/85">
                {t("user.overview.cta.text")}
              </p>
            </div>
            <Button variant="secondary" size="lg" asChild>
              <Link href="/batches">{t("hero.browse")}</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
