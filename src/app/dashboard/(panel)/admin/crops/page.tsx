import type { Metadata } from "next";
import { CropsView } from "@/components/admin/crops-view";

export const metadata: Metadata = { title: "Manage Crops" };

export default function AdminCropsPage(): React.JSX.Element {
  return <CropsView />;
}
