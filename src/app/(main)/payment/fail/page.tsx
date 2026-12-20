import type { Metadata } from "next";
import { PaymentFailView } from "@/components/payment/payment-fail-view";
import { readParam } from "@/lib/search-params";

export const metadata: Metadata = { title: "Payment Failed" };

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function PaymentFailPage({
  searchParams,
}: PageProps): Promise<React.JSX.Element> {
  const params = await searchParams;
  return <PaymentFailView batchId={readParam(params.batchId)} />;
}
