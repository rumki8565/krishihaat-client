"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import { fillTemplate, formatNumber } from "@/lib/format";
import {
  getPageItems,
  toSearchParams,
  type BatchQuery,
} from "@/lib/batch-query";

interface BatchPaginationProps {
  query: BatchQuery;
  page: number;
  totalPages: number;
}

export function BatchPagination({
  query,
  page,
  totalPages,
}: BatchPaginationProps): React.JSX.Element | null {
  const { t, language } = useLanguage();

  if (totalPages <= 1) {
    return null;
  }

  function hrefFor(target: number): string {
    const queryString: string = toSearchParams({
      ...query,
      page: target,
    }).toString();
    return queryString ? `/batches?${queryString}` : "/batches";
  }

  return (
    <nav
      aria-label={t("pagination.label")}
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      {page > 1 ? (
        <Button variant="outline" size="sm" asChild>
          <Link href={hrefFor(page - 1)}>
            <ChevronLeft className="size-4" />
            {t("pagination.previous")}
          </Link>
        </Button>
      ) : (
        <Button variant="outline" size="sm" disabled>
          <ChevronLeft className="size-4" />
          {t("pagination.previous")}
        </Button>
      )}

      {getPageItems(page, totalPages).map(
        (item: number | "gap", index: number) =>
          item === "gap" ? (
            <span
              key={`gap-${index}`}
              className="px-1 text-muted-foreground"
              aria-hidden="true"
            >
              …
            </span>
          ) : (
            <Button
              key={item}
              size="sm"
              variant={item === page ? "default" : "outline"}
              aria-current={item === page ? "page" : undefined}
              aria-label={fillTemplate(t("pagination.page"), {
                page: String(item),
              })}
              asChild
            >
              <Link href={hrefFor(item)}>{formatNumber(item, language)}</Link>
            </Button>
          ),
      )}

      {page < totalPages ? (
        <Button variant="outline" size="sm" asChild>
          <Link href={hrefFor(page + 1)}>
            {t("pagination.next")}
            <ChevronRight className="size-4" />
          </Link>
        </Button>
      ) : (
        <Button variant="outline" size="sm" disabled>
          {t("pagination.next")}
          <ChevronRight className="size-4" />
        </Button>
      )}
    </nav>
  );
}
