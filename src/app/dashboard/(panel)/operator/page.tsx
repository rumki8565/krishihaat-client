import type { Metadata } from "next";
import { OperatorOverview } from "@/components/operator/operator-overview";

export const metadata: Metadata = { title: "Operator Dashboard" };

export default function OperatorDashboardPage(): React.JSX.Element {
  return <OperatorOverview />;
}
