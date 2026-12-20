"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Package,
  Sprout,
  Store,
  Tag,
  Truck,
  User,
  Scale,
  type LucideIcon,
} from "lucide-react";
import { OrderPanel } from "@/components/batches/order-panel";
import { ReviewsList } from "@/components/batches/reviews-list";
import { SafeImage } from "@/components/shared/safe-image";
import { StarRating } from "@/components/shared/star-rating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/components/providers/language-provider";
import type { TranslationKey } from "@/i18n/dictionaries";
import { CATEGORY_OPTIONS, type CategoryOption } from "@/lib/batch-query";
import {
  fillTemplate,
  formatBdt,
  formatDate,
  formatNumber,
} from "@/lib/format";
import type { Batch, BatchStatus, FarmRating } from "@/types/batch";
import type { Review } from "@/types/review";

interface BatchDetailsViewProps {
  batch: Batch;
  reviews: Review[];
  farmRating: FarmRating;
}

const STATUS_LABELS: Record<BatchStatus, TranslationKey> = {
  open: "batchStatus.open",
  dispatched: "batchStatus.dispatched",
  delivered: "batchStatus.delivered",
  cancelled: "batchStatus.cancelled",
};

interface Fact {
  Icon: LucideIcon;
  label: string;
  value: string;
}

export function BatchDetailsView({
  batch,
  reviews,
  farmRating,
}: BatchDetailsViewProps): React.JSX.Element {
  const { t, language } = useLanguage();

  const soldOut: boolean = batch.availableKg <= 0;
  const soldKg: number = batch.totalKg - batch.availableKg;
  const percent: number =
    batch.totalKg > 0 ? Math.round((soldKg / batch.totalKg) * 100) : 0;

  const categoryOption: CategoryOption | undefined = CATEGORY_OPTIONS.find(
    (option: CategoryOption): boolean => option.value === batch.category,
  );
  const categoryLabel: string = categoryOption
    ? t(categoryOption.label)
    : batch.category;

  const facts: Fact[] = [
    { Icon: Sprout, label: t("details.crop"), value: batch.cropName },
    { Icon: Tag, label: t("details.category"), value: categoryLabel },
    { Icon: MapPin, label: t("details.district"), value: batch.district },
    {
      Icon: CalendarDays,
      label: t("details.harvestDate"),
      value: formatDate(batch.harvestDate, language),
    },
    {
      Icon: Scale,
      label: t("details.minOrder"),
      value: `${formatNumber(batch.minOrderKg, language)} ${t("unit.kg")}`,
    },
    {
      Icon: Truck,
      label: t("details.delivery"),
      value: formatBdt(batch.deliveryCharge, language),
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Button variant="ghost" size="sm" asChild className="mb-6">
        <Link href="/batches">
          <ArrowLeft className="size-4" />
          {t("details.back")}
        </Link>
      </Button>

      <header className="mb-8 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{categoryLabel}</Badge>
          {batch.status !== "open" ? (
            <Badge
              variant={batch.status === "cancelled" ? "destructive" : "default"}
            >
              {t(STATUS_LABELS[batch.status])}
            </Badge>
          ) : soldOut ? (
            <Badge variant="destructive">{t("batch.soldOut")}</Badge>
          ) : (
            <Badge>{t(STATUS_LABELS.open)}</Badge>
          )}
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {batch.title}
        </h1>
        <p className="text-lg font-medium text-primary">{batch.cropName}</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[3fr_2fr]">
        <div className="space-y-10">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border bg-muted">
            <SafeImage
              src={batch.image}
              alt={batch.title}
              className="size-full"
            />
          </div>

          <section aria-labelledby="about-heading" className="space-y-3">
            <h2
              id="about-heading"
              className="text-2xl font-bold tracking-tight"
            >
              {t("details.about")}
            </h2>
            <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
              {batch.description}
            </p>
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            {facts.map(({ Icon, label, value }: Fact) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-xl border bg-card p-4"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="truncate font-semibold">{value}</p>
                </div>
              </div>
            ))}
          </section>

          <ReviewsList reviews={reviews} rating={farmRating} />
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="space-y-5 rounded-2xl border bg-card p-6 shadow-sm">
            <div>
              <p className="text-sm text-muted-foreground">
                {t("details.pricePerKg")}
              </p>
              <p className="text-4xl font-bold text-foreground">
                {formatBdt(batch.pricePerKg, language)}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="flex items-center gap-2 font-medium">
                  <Package className="size-4 text-primary" />
                  {t("details.stock")}
                </span>
                <span className="text-muted-foreground">
                  {fillTemplate(t("details.soldPercent"), {
                    percent: formatNumber(percent, language),
                  })}
                </span>
              </div>
              <Progress value={percent} aria-label={t("details.stock")} />
              <p className="text-sm font-semibold">
                {fillTemplate(t("details.stockOf"), {
                  available: formatNumber(batch.availableKg, language),
                  total: formatNumber(batch.totalKg, language),
                })}
              </p>
            </div>

            <OrderPanel batch={batch} />
          </div>

          <div className="space-y-4 rounded-2xl border bg-card p-6 shadow-sm">
            <h2 className="text-lg font-semibold">{t("details.operator")}</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Store className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">
                    {t("details.farm")}
                  </p>
                  <p className="font-semibold">{batch.farmName}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <User className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">
                    {t("details.operatorName")}
                  </p>
                  <p className="font-semibold">{batch.operatorName}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">
                    {t("details.district")}
                  </p>
                  <p className="font-semibold">{batch.district}</p>
                </div>
              </li>
              {farmRating.count > 0 ? (
                <li className="flex items-center gap-3">
                  <StarRating rating={farmRating.average} />
                  <span className="text-muted-foreground">
                    {formatNumber(farmRating.average, language)} (
                    {formatNumber(farmRating.count, language)})
                  </span>
                </li>
              ) : null}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
