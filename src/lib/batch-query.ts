import type { TranslationKey } from "@/i18n/dictionaries";
import { DISTRICTS } from "@/lib/districts";

export const BATCH_PAGE_SIZE = 9;

export type BatchSort = "latest" | "price-asc" | "price-desc" | "harvest-asc";

export interface CategoryOption {
  value: string; // exactly the category name saved in the database
  label: TranslationKey;
}

export interface SortOption {
  value: BatchSort;
  label: TranslationKey;
}

export const CATEGORY_OPTIONS: CategoryOption[] = [
  { value: "Fruit", label: "category.fruit" },
  { value: "Vegetable", label: "category.vegetable" },
  { value: "Rice & Grain", label: "category.rice" },
  { value: "Fish", label: "category.fish" },
  { value: "Honey & Dairy", label: "category.honey" },
  { value: "Spice", label: "category.spice" },
];

export const SORT_OPTIONS: SortOption[] = [
  { value: "latest", label: "batches.sort.latest" },
  { value: "price-asc", label: "batches.sort.priceAsc" },
  { value: "price-desc", label: "batches.sort.priceDesc" },
  { value: "harvest-asc", label: "batches.sort.harvest" },
];

export interface BatchQuery {
  search: string;
  category: string;
  district: string;
  sort: BatchSort;
  page: number;
}

type RawParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }
  return value ?? "";
}

export function parseBatchQuery(raw: RawParams): BatchQuery {
  const search: string = first(raw.search).trim().slice(0, 100);

  const categoryRaw: string = first(raw.category);
  const category: string = CATEGORY_OPTIONS.some(
    (option: CategoryOption): boolean => option.value === categoryRaw,
  )
    ? categoryRaw
    : "";

  const districtRaw: string = first(raw.district);
  const district: string = DISTRICTS.includes(districtRaw) ? districtRaw : "";

  const sortRaw: string = first(raw.sort);
  const sort: BatchSort =
    SORT_OPTIONS.find((option: SortOption): boolean => option.value === sortRaw)
      ?.value ?? "latest";

  const pageNumber: number = Math.floor(Number(first(raw.page)));
  const page: number =
    Number.isFinite(pageNumber) && pageNumber > 1 ? pageNumber : 1;

  return { search, category, district, sort, page };
}

// the browser URL (default values are left out to keep it short)
export function toSearchParams(query: BatchQuery): URLSearchParams {
  const params: URLSearchParams = new URLSearchParams();
  if (query.search) params.set("search", query.search);
  if (query.category) params.set("category", query.category);
  if (query.district) params.set("district", query.district);
  if (query.sort !== "latest") params.set("sort", query.sort);
  if (query.page > 1) params.set("page", String(query.page));
  return params;
}

// the Express API call: GET /api/batches?search=...&category=...&sort=...&page=...&limit=9
export function toApiQuery(query: BatchQuery): string {
  const params: URLSearchParams = toSearchParams(query);
  params.set("limit", String(BATCH_PAGE_SIZE));
  return params.toString();
}

export function hasActiveFilters(query: BatchQuery): boolean {
  return (
    query.search.length > 0 ||
    query.category.length > 0 ||
    query.district.length > 0 ||
    query.sort !== "latest"
  );
}

// 1 ... 4 5 6 ... 12
export function getPageItems(
  current: number,
  total: number,
): (number | "gap")[] {
  const wanted: Set<number> = new Set<number>([
    1,
    total,
    current - 1,
    current,
    current + 1,
  ]);
  const pages: number[] = [...wanted]
    .filter((page: number): boolean => page >= 1 && page <= total)
    .sort((a: number, b: number): number => a - b);

  const items: (number | "gap")[] = [];
  pages.forEach((page: number, index: number): void => {
    if (index > 0 && page - pages[index - 1] > 1) {
      items.push("gap");
    }
    items.push(page);
  });
  return items;
}
