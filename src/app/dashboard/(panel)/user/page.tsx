import type { Metadata } from "next";
import { UserOverview } from "@/components/user/user-overview";

export const metadata: Metadata = { title: "My Dashboard" };

export default function UserDashboardPage(): React.JSX.Element {
  return <UserOverview />;
}
