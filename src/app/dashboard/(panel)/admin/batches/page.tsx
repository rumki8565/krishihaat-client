import type { Metadata } from "next";
import { AdminBatchesView } from "@/components/admin/admin-batches-view";

export const metadata: Metadata = { title: "All Batches" };

export default function AdminBatchesPage(): React.JSX.Element {
  return <AdminBatchesView />;
}
