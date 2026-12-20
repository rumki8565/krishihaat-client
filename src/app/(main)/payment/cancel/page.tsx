import type { Metadata } from "next";
import { PaymentCancelView } from "@/components/payment/payment-cancel-view";
import { readParam } from "@/lib/search-params";

export const metadata: Metadata = { title: "Payment Cancelled" };

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function PaymentCancelPage({
  searchParams,
}: PageProps): Promise<React.JSX.Element> {
  const params = await searchParams;
  return (
    <PaymentCancelView
      tranId={readParam(params.tranId)}
      batchId={readParam(params.batchId)}
    />
  );
}
