"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { CalendarDays, MapPin, Package, Store } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/shared/safe-image";
import { StarRating } from "@/components/shared/star-rating";
import { useLanguage } from "@/components/providers/language-provider";
import { formatBdt, formatDate, formatNumber } from "@/lib/format";
import type { Batch } from "@/types/batch";

interface BatchCardProps {
  batch: Batch;
  index?: number;
}

export function BatchCard({
  batch,
  index = 0,
}: BatchCardProps): React.JSX.Element {
  const { t, language } = useLanguage();
  const soldOut: boolean = batch.availableKg <= 0;
  const rating = batch.farmRating;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -4 }}
      className="h-full"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-shadow hover:shadow-lg">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
          <SafeImage
            src={batch.image}
            alt={batch.title}
            className="size-full"
          />
          <Badge className="absolute left-3 top-3 bg-background/90 text-foreground hover:bg-background/90">
            {batch.category}
          </Badge>
          {soldOut ? (
            <Badge variant="destructive" className="absolute right-3 top-3">
              {t("batch.soldOut")}
            </Badge>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="space-y-1">
            <h3 className="line-clamp-2 min-h-12 text-base font-semibold leading-6">
              {batch.title}
            </h3>
            <p className="text-sm font-medium text-primary">{batch.cropName}</p>
          </div>

          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-primary" />
              <span className="truncate">{batch.district}</span>
            </li>
            <li className="flex items-center gap-2">
              <CalendarDays className="size-4 shrink-0 text-primary" />
              <span className="truncate">
                {t("batch.harvest")}: {formatDate(batch.harvestDate, language)}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Package className="size-4 shrink-0 text-primary" />
              <span className="truncate">
                {formatNumber(batch.availableKg, language)} {t("unit.kg")}{" "}
                {t("batch.available")}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Store className="size-4 shrink-0 text-primary" />
              <span className="truncate">{batch.farmName}</span>
            </li>
          </ul>

          {rating && rating.count > 0 ? (
            <div className="flex items-center gap-2 text-sm">
              <StarRating rating={rating.average} />
              <span className="text-muted-foreground">
                {formatNumber(rating.average, language)} (
                {formatNumber(rating.count, language)})
              </span>
            </div>
          ) : null}

          <div className="mt-auto flex items-end justify-between gap-3 border-t pt-3">
            <div>
              <p className="text-xl font-bold leading-none text-foreground">
                {formatBdt(batch.pricePerKg, language)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {t("batch.perKg")}
              </p>
            </div>
            {soldOut ? (
              <Button size="sm" disabled>
                {t("batch.soldOut")}
              </Button>
            ) : (
              <Button size="sm" asChild>
                <Link href={`/batches/${batch._id}`}>
                  {t("batch.viewDetails")}
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
