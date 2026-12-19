"use client";

import Link from "next/link";
import { ArrowRight, CloudOff, Sprout } from "lucide-react";
import { BatchCard } from "@/components/batches/batch-card";
import { EmptyState } from "@/components/shared/empty-state";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import type { Batch } from "@/types/batch";

interface LatestBatchesSectionProps {
  // null means the server could not be reached
  batches: Batch[] | null;
}

export function LatestBatchesSection({
  batches,
}: LatestBatchesSectionProps): React.JSX.Element {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20" aria-labelledby="latest-batches">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="latest-batches"
            align="left"
            eyebrow={t("home.batches.eyebrow")}
            title={t("home.batches.title")}
            subtitle={t("home.batches.subtitle")}
          />
          <Button variant="outline" asChild className="self-start sm:self-auto">
            <Link href="/batches">
              {t("home.batches.viewAll")}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        {batches === null ? (
          <EmptyState
            icon={CloudOff}
            title={t("home.batches.error")}
            hint={t("home.batches.errorHint")}
          />
        ) : batches.length === 0 ? (
          <EmptyState
            icon={Sprout}
            title={t("home.batches.empty")}
            hint={t("home.batches.emptyHint")}
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {batches.map((batch: Batch, index: number) => (
              <BatchCard key={batch._id} batch={batch} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
