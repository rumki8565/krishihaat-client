import type { Metadata } from "next";
import { BatchOrdersView } from "@/components/operator/batch-orders-view";

export const metadata: Metadata = { title: "Batch Orders" };

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function BatchOrdersPage({
  params,
}: PageProps): Promise<React.JSX.Element> {
  const { id } = await params;
  return <BatchOrdersView batchId={id} />;
}
