"use client";

import Link from "next/link";
import {
  Layers,
  Package,
  PackageCheck,
  PlusCircle,
  Wallet,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { DataError, StatGridSkeleton } from "@/components/dashboard/data-state";
import { StatCard } from "@/components/dashboard/stat-card";
import { VerificationBanner } from "@/components/operator/verification-banner";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import { useAuthedData } from "@/hooks/use-authed-data";
import { useSession } from "@/lib/auth-client";
import { fillTemplate, formatBdt, formatNumber } from "@/lib/format";
import type { OperatorStats } from "@/types/stats";

interface StatsResponse {
  success: boolean;
  stats: OperatorStats;
}

export function OperatorOverview(): React.JSX.Element {
  const { t, language } = useLanguage();
  const { data: session } = useSession();
  const { state, reload } = useAuthedData<StatsResponse>("/api/operator/stats");

  const verified: boolean = Boolean(session?.user.isVerified);

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("op.overview.title")}
        description={fillTemplate(t("dash.welcome"), {
          name: session?.user.name ?? "",
        })}
      />

      {session && !verified ? <VerificationBanner /> : null}

      {state.status === "loading" ? (
        <StatGridSkeleton count={4} />
      ) : state.status === "error" ? (
        <DataError onRetry={reload} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            icon={Layers}
            label={t("op.stat.totalBatches")}
            value={formatNumber(state.data.stats.totalBatches, language)}
          />
          <StatCard
            icon={Package}
            label={t("op.stat.openBatches")}
            value={formatNumber(state.data.stats.openBatches, language)}
          />
          <StatCard
            icon={PackageCheck}
            label={t("op.stat.kgSold")}
            value={`${formatNumber(state.data.stats.totalKgSold, language)} ${t("unit.kg")}`}
          />
          <StatCard
            icon={Wallet}
            label={t("op.stat.revenue")}
            value={formatBdt(state.data.stats.totalRevenue, language)}
          />
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3 rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold">{t("op.quick.add")}</h2>
          <p className="text-sm text-muted-foreground">
            {t("op.quick.addText")}
          </p>
          {verified ? (
            <Button asChild>
              <Link href="/dashboard/operator/add-batch">
                <PlusCircle className="size-4" />
                {t("myBatches.add")}
              </Link>
            </Button>
          ) : (
            <Button disabled>
              <PlusCircle className="size-4" />
              {t("myBatches.add")}
            </Button>
          )}
        </div>

        <div className="space-y-3 rounded-xl border bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold">{t("op.quick.manage")}</h2>
          <p className="text-sm text-muted-foreground">
            {t("op.quick.manageText")}
          </p>
          <Button variant="outline" asChild>
            <Link href="/dashboard/operator/my-batches">
              <Package className="size-4" />
              {t("dash.nav.myBatches")}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
