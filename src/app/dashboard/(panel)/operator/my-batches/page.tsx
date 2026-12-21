import type { Metadata } from "next";
import { MyBatchesView } from "@/components/operator/my-batches-view";

export const metadata: Metadata = { title: "My Batches" };

export default function MyBatchesPage(): React.JSX.Element {
  return <MyBatchesView />;
}
