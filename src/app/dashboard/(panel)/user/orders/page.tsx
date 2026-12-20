import type { Metadata } from "next";
import { OrdersView } from "@/components/user/orders-view";

export const metadata: Metadata = { title: "My Orders" };

export default function UserOrdersPage(): React.JSX.Element {
  return <OrdersView />;
}
