"use client";

import {
  useCallback,
  useEffect,
  useOptimistic,
  useState,
  useTransition,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Loader2, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/components/providers/language-provider";
import {
  CATEGORY_OPTIONS,
  SORT_OPTIONS,
  hasActiveFilters,
  type BatchQuery,
  type BatchSort,
  type CategoryOption,
  type SortOption,
} from "@/lib/batch-query";
import { DISTRICTS } from "@/lib/districts";

const SELECT_CLASS =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50";

interface SelectValues {
  category: string;
  district: string;
  sort: BatchSort;
}

export function BatchFilters({
  query,
}: {
  query: BatchQuery;
}): React.JSX.Element {
  const router = useRouter();
  const pathname: string = usePathname();
  const searchParams = useSearchParams();
  const { t } = useLanguage();
  const [isPending, startTransition] = useTransition();

  // ---- search box: local text, kept in step with the URL ----
  const [text, setText] = useState<string>(query.search);
  const [syncedSearch, setSyncedSearch] = useState<string>(query.search);
  // the search value we pushed ourselves and are still waiting to see in the URL
  const [pushedSearch, setPushedSearch] = useState<string | null>(null);

  // the URL changed: copy it into the box, unless it is just our own push coming back
  if (query.search !== syncedSearch) {
    setSyncedSearch(query.search);
    if (query.search === pushedSearch) {
      setPushedSearch(null);
    } else {
      setText(query.search);
    }
  }

  // ---- dropdowns: show the choice at once, the URL catches up afterwards ----
  const [selects, setSelectsOptimistic] = useOptimistic<
    SelectValues,
    SelectValues
  >(
    { category: query.category, district: query.district, sort: query.sort },
    (_current: SelectValues, next: SelectValues): SelectValues => next,
  );

  const navigate = useCallback(
    (params: URLSearchParams, optimistic?: SelectValues): void => {
      params.delete("page"); // a new search, filter or sort always starts on page 1
      const queryString: string = params.toString();
      startTransition((): void => {
        if (optimistic) {
          setSelectsOptimistic(optimistic);
        }
        router.push(queryString ? `${pathname}?${queryString}` : pathname, {
          scroll: false,
        });
      });
    },
    [router, pathname, setSelectsOptimistic],
  );

  // debounce the search box: wait until the visitor stops typing
  const target: string = pushedSearch ?? query.search;
  useEffect((): (() => void) => {
    const timer: ReturnType<typeof setTimeout> = setTimeout((): void => {
      const trimmed: string = text.trim();
      if (trimmed === target) {
        return;
      }
      const params: URLSearchParams = new URLSearchParams(
        searchParams.toString(),
      );
      if (trimmed) {
        params.set("search", trimmed);
      } else {
        params.delete("search");
      }
      setPushedSearch(trimmed);
      navigate(params);
    }, 450);
    return (): void => clearTimeout(timer);
  }, [text, target, searchParams, navigate]);

  function handleSelect(key: keyof SelectValues, value: string): void {
    const next: SelectValues = {
      category: key === "category" ? value : selects.category,
      district: key === "district" ? value : selects.district,
      sort: key === "sort" ? (value as BatchSort) : selects.sort,
    };
    const params: URLSearchParams = new URLSearchParams(
      searchParams.toString(),
    );
    const urlValue: string = key === "sort" && value === "latest" ? "" : value;
    if (urlValue) {
      params.set(key, urlValue);
    } else {
      params.delete(key);
    }
    navigate(params, next);
  }

  function handleClearAll(): void {
    setText("");
    if (query.search !== "") {
      setPushedSearch("");
    }
    navigate(new URLSearchParams(), {
      category: "",
      district: "",
      sort: "latest",
    });
  }

  return (
    <div className="space-y-4 rounded-xl border bg-card p-4 shadow-sm sm:p-5">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="space-y-2">
          <Label htmlFor="batch-search">{t("batches.search.label")}</Label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="batch-search"
              type="search"
              value={text}
              placeholder={t("batches.search.placeholder")}
              className="h-10 pl-9 pr-10"
              onChange={(event): void => setText(event.target.value)}
            />
            {isPending ? (
              <Loader2 className="absolute right-3 top-1/2 size-4 -translate-y-1/2 animate-spin text-primary" />
            ) : text.length > 0 ? (
              <button
                type="button"
                aria-label={t("batches.search.clear")}
                onClick={(): void => setText("")}
                className="absolute right-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            ) : null}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="batch-category">{t("batches.filter.category")}</Label>
          <select
            id="batch-category"
            value={selects.category}
            className={SELECT_CLASS}
            onChange={(event): void =>
              handleSelect("category", event.target.value)
            }
          >
            <option value="">{t("batches.filter.allCategories")}</option>
            {CATEGORY_OPTIONS.map((option: CategoryOption) => (
              <option key={option.value} value={option.value}>
                {t(option.label)}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="batch-district">{t("batches.filter.district")}</Label>
          <select
            id="batch-district"
            value={selects.district}
            className={SELECT_CLASS}
            onChange={(event): void =>
              handleSelect("district", event.target.value)
            }
          >
            <option value="">{t("batches.filter.allDistricts")}</option>
            {DISTRICTS.map((district: string) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="batch-sort">{t("batches.filter.sort")}</Label>
          <select
            id="batch-sort"
            value={selects.sort}
            className={SELECT_CLASS}
            onChange={(event): void => handleSelect("sort", event.target.value)}
          >
            {SORT_OPTIONS.map((option: SortOption) => (
              <option key={option.value} value={option.value}>
                {t(option.label)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasActiveFilters(query) ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleClearAll}
        >
          <X className="size-4" />
          {t("batches.clear")}
        </Button>
      ) : null}
    </div>
  );
}
