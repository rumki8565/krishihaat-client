import type { Metadata } from "next";
import { AddBatchView } from "@/components/operator/add-batch-view";

export const metadata: Metadata = { title: "Add Batch" };

export default function AddBatchPage(): React.JSX.Element {
  return <AddBatchView />;
}
