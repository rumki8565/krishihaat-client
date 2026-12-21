"use client";

import Link from "next/link";
import { Layers, UserCheck, Users, Wallet } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { DataError, StatGridSkeleton } from "@/components/dashboard/data-state";
import { StatCard } from "@/components/dashboard/stat-card";
import { RevenueChart } from "@/components/admin/revenue-chart";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/components/providers/language-provider";
import { useAuthedData } from "@/hooks/use-authed-data";
import { useSession } from "@/lib/auth-client";
import { fillTemplate, formatBdt, formatNumber } from "@/lib/format";
import type { AdminStats } from "@/types/stats";

interface StatsResponse {
  success: boolean;
  stats: AdminStats;
}

export function AdminOverview(): React.JSX.Element {
  const { t, language } = useLanguage();
  const { data: session } = useSession();
  const { state, reload } = useAuthedData<StatsResponse>("/api/admin/stats");

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("admin.overview.title")}
        description={fillTemplate(t("dash.welcome"), {
          name: session?.user.name ?? "",
        })}
      />

      {state.status === "loading" ? (
        <>
          <StatGridSkeleton count={4} />
          <Skeleton className="h-96 rounded-xl" />
        </>
      ) : state.status === "error" ? (
        <DataError onRetry={reload} />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              icon={Users}
              label={t("admin.stat.users")}
              value={formatNumber(state.data.stats.totalUsers, language)}
              hint={t("admin.stat.usersHint")}
            />
            <StatCard
              icon={UserCheck}
              label={t("admin.stat.operators")}
              value={formatNumber(state.data.stats.totalOperators, language)}
              hint={fillTemplate(t("admin.stat.operatorsHint"), {
                count: formatNumber(
                  state.data.stats.pendingOperators,
                  language,
                ),
              })}
            />
            <StatCard
              icon={Layers}
              label={t("admin.stat.batches")}
              value={formatNumber(state.data.stats.totalBatches, language)}
            />
            <StatCard
              icon={Wallet}
              label={t("admin.stat.revenue")}
              value={formatBdt(state.data.stats.totalRevenue, language)}
            />
          </div>

          {state.data.stats.pendingOperators > 0 ? (
            <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-950 sm:flex-row sm:items-center dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-100">
              <p className="text-sm font-medium">
                {fillTemplate(t("admin.stat.operatorsHint"), {
                  count: formatNumber(
                    state.data.stats.pendingOperators,
                    language,
                  ),
                })}
              </p>
              <Button size="sm" asChild>
                <Link href="/dashboard/admin/users">{t("dash.nav.users")}</Link>
              </Button>
            </div>
          ) : null}

          <RevenueChart stats={state.data.stats} />
        </>
      )}
    </div>
  );
}
