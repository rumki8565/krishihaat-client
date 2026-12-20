import type { Metadata } from "next";
import { PaymentSuccessView } from "@/components/payment/payment-success-view";
import { readParam } from "@/lib/search-params";

export const metadata: Metadata = { title: "Payment Result" };

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function PaymentSuccessPage({
  searchParams,
}: PageProps): Promise<React.JSX.Element> {
  const params = await searchParams;
  return (
    <PaymentSuccessView
      tranId={readParam(params.tranId)}
      sessionId={readParam(params.session_id)}
    />
  );
}
