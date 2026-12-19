import { HeroSection } from "@/components/home/hero-section";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { LatestBatchesSection } from "@/components/home/latest-batches-section";
import { WhyFarmersSection } from "@/components/home/why-farmers-section";
import { apiFetch } from "@/lib/api";
import type { Batch, BatchListResponse } from "@/types/batch";

// always fresh: the section must show the latest open batches
export const dynamic = "force-dynamic";

async function loadLatestBatches(): Promise<Batch[] | null> {
  try {
    const data: BatchListResponse = await apiFetch<BatchListResponse>(
      "/api/batches?limit=6&inStock=true",
      { cache: "no-store" },
    );
    return data.batches;
  } catch {
    return null;
  }
}

export default async function HomePage(): Promise<React.JSX.Element> {
  const batches: Batch[] | null = await loadLatestBatches();

  return (
    <main>
      <HeroSection />
      <LatestBatchesSection batches={batches} />
      <HowItWorksSection />
      <WhyFarmersSection />
    </main>
  );
}
