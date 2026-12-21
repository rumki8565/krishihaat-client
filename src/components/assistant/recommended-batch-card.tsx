"use client";

import Link from "next/link";
import { CalendarDays, MapPin, Package } from "lucide-react";
import { SafeImage } from "@/components/shared/safe-image";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import { formatBdt, formatDate, formatNumber } from "@/lib/format";
import type { RecommendedBatch } from "@/types/assistant";

export function RecommendedBatchCard({
  batch,
}: {
  batch: RecommendedBatch;
}): React.JSX.Element {
  const { t, language } = useLanguage();

  return (
    <article className="flex h-full gap-3 rounded-xl border bg-card p-3 shadow-sm">
      <SafeImage
        src={batch.image}
        alt={batch.title}
        className="size-20 shrink-0 rounded-lg"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="line-clamp-2 text-sm font-semibold leading-snug">
          {batch.title}
        </p>
        <p className="text-xs font-medium text-primary">{batch.cropName}</p>
        <ul className="space-y-0.5 text-xs text-muted-foreground">
          <li className="flex items-center gap-1.5">
            <MapPin className="size-3.5 shrink-0" />
            <span className="truncate">{batch.district}</span>
          </li>
          <li className="flex items-center gap-1.5">
            <CalendarDays className="size-3.5 shrink-0" />
            <span className="truncate">
              {formatDate(batch.harvestDate, language)}
            </span>
          </li>
          <li className="flex items-center gap-1.5">
            <Package className="size-3.5 shrink-0" />
            <span className="truncate">
              {formatNumber(batch.availableKg, language)} {t("unit.kg")}{" "}
              {t("batch.available")}
            </span>
          </li>
        </ul>
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <p className="text-sm font-bold">
            {formatBdt(batch.pricePerKg, language)}
            <span className="text-xs font-normal text-muted-foreground">
              {" "}
              / {t("unit.kg")}
            </span>
          </p>
          <Button size="sm" asChild>
            <Link href={`/batches/${batch._id}`}>{t("batch.viewDetails")}</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
