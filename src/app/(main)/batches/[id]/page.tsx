import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CloudOff } from "lucide-react";
import { BatchDetailsView } from "@/components/batches/batch-details-view";
import { ErrorMessage } from "@/components/batches/details-error";
import { ApiError, apiFetch } from "@/lib/api";
import type { Batch, FarmRating } from "@/types/batch";
import type { ReviewsResponse } from "@/types/review";

export const metadata: Metadata = { title: "Batch Details" };

// always fresh: the available kg changes after every payment
export const dynamic = "force-dynamic";

interface BatchPageProps {
  params: Promise<{ id: string }>;
}

type LoadResult =
  | { kind: "ok"; batch: Batch }
  | { kind: "missing" }
  | { kind: "error" };

const NO_RATING: FarmRating = { average: 0, count: 0 };

async function loadBatch(id: string): Promise<LoadResult> {
  try {
    const data = await apiFetch<{ success: boolean; batch: Batch }>(
      `/api/batches/${encodeURIComponent(id)}`,
      { cache: "no-store" },
    );
    return { kind: "ok", batch: data.batch };
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return { kind: "missing" };
    }
    return { kind: "error" };
  }
}

async function loadReviews(id: string): Promise<ReviewsResponse | null> {
  try {
    return await apiFetch<ReviewsResponse>(
      `/api/reviews/batch/${encodeURIComponent(id)}`,
      {
        cache: "no-store",
      },
    );
  } catch {
    return null;
  }
}

export default async function BatchDetailsPage({
  params,
}: BatchPageProps): Promise<React.JSX.Element> {
  const { id } = await params;

  const [result, reviewData] = await Promise.all([
    loadBatch(id),
    loadReviews(id),
  ]);

  if (result.kind === "missing") {
    notFound();
  }
  if (result.kind === "error") {
    return <ErrorMessage icon={CloudOff} />;
  }

  const batch: Batch = result.batch;

  return (
    <BatchDetailsView
      batch={batch}
      reviews={reviewData?.reviews ?? []}
      farmRating={batch.farmRating ?? reviewData?.farmRating ?? NO_RATING}
    />
  );
}
