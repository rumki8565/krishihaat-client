import type { Metadata } from "next";
import { PaymentsView } from "@/components/user/payments-view";

export const metadata: Metadata = { title: "Payment History" };

export default function UserPaymentsPage(): React.JSX.Element {
  return <PaymentsView />;
}
