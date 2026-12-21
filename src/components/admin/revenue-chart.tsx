"use client";

import { useState } from "react";
import { BarChart3 } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import { categoryLabelKey } from "@/lib/categories";
import { formatBdt, formatCompact, formatMonth } from "@/lib/format";
import type { AdminStats } from "@/types/stats";

type Mode = "category" | "month";

interface ChartPoint {
  label: string;
  revenue: number;
}

export function RevenueChart({
  stats,
}: {
  stats: Pick<AdminStats, "revenueByCategory" | "revenueByMonth">;
}): React.JSX.Element {
  const { t, language } = useLanguage();
  const [mode, setMode] = useState<Mode>("category");

  const data: ChartPoint[] =
    mode === "category"
      ? stats.revenueByCategory.map((row): ChartPoint => {
          const key = categoryLabelKey(row.category);
          return { label: key ? t(key) : row.category, revenue: row.revenue };
        })
      : stats.revenueByMonth.map(
          (row): ChartPoint => ({
            label: formatMonth(row.month, language),
            revenue: row.revenue,
          }),
        );

  return (
    <section
      className="rounded-xl border bg-card p-5 shadow-sm"
      aria-labelledby="revenue-chart"
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 id="revenue-chart" className="text-lg font-semibold">
          {t("admin.chart.title")}
        </h2>
        <div
          className="flex gap-2"
          role="group"
          aria-label={t("admin.chart.title")}
        >
          <Button
            type="button"
            size="sm"
            variant={mode === "category" ? "default" : "outline"}
            aria-pressed={mode === "category"}
            onClick={(): void => setMode("category")}
          >
            {t("admin.chart.byCategory")}
          </Button>
          <Button
            type="button"
            size="sm"
            variant={mode === "month" ? "default" : "outline"}
            aria-pressed={mode === "month"}
            onClick={(): void => setMode("month")}
          >
            {t("admin.chart.byMonth")}
          </Button>
        </div>
      </div>

      {data.length === 0 ? (
        <EmptyState icon={BarChart3} title={t("admin.chart.empty")} />
      ) : (
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
            >
              <CartesianGrid vertical={false} stroke="var(--border)" />
              <XAxis
                dataKey="label"
                interval={0}
                tickLine={false}
                axisLine={{ stroke: "var(--border)" }}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              />
              <YAxis
                width={56}
                tickLine={false}
                axisLine={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                tickFormatter={(value: number): string =>
                  formatCompact(value, language)
                }
              />
              <Tooltip
                cursor={{ fill: "var(--muted)" }}
                contentStyle={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  color: "var(--foreground)",
                }}
                labelStyle={{ color: "var(--foreground)" }}
                formatter={(value) => [
                  formatBdt(Number(value), language),
                  t("admin.chart.revenue"),
                ]}
              />
              <Bar
                dataKey="revenue"
                fill="var(--primary)"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
