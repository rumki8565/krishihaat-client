import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BatchFilters } from "@/components/batches/batch-filters";
import { BatchesHeader } from "@/components/batches/batches-header";
import { BatchesResults } from "@/components/batches/batches-results";
import { apiFetch } from "@/lib/api";
import {
  parseBatchQuery,
  toApiQuery,
  toSearchParams,
  type BatchQuery,
} from "@/lib/batch-query";
import type { BatchListResponse } from "@/types/batch";

export const metadata: Metadata = { title: "Harvest Batches" };

// the results depend on the URL, so the page is rendered on every request
export const dynamic = "force-dynamic";

interface BatchesPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

async function loadBatches(
  query: BatchQuery,
): Promise<BatchListResponse | null> {
  try {
    return await apiFetch<BatchListResponse>(
      `/api/batches?${toApiQuery(query)}`,
      {
        cache: "no-store",
      },
    );
  } catch {
    return null;
  }
}

export default async function BatchesPage({
  searchParams,
}: BatchesPageProps): Promise<React.JSX.Element> {
  const query: BatchQuery = parseBatchQuery(await searchParams);
  const data: BatchListResponse | null = await loadBatches(query);

  // a page number that is too high (an old link) goes to the last real page
  if (data !== null && data.totalPages > 0 && query.page > data.totalPages) {
    const params: URLSearchParams = toSearchParams({
      ...query,
      page: data.totalPages,
    });
    redirect(`/batches?${params.toString()}`);
  }

  return (
    <main>
      <BatchesHeader />
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <Suspense fallback={null}>
          <BatchFilters query={query} />
        </Suspense>
        <BatchesResults data={data} query={query} />
      </div>
    </main>
  );
}
