import type { Metadata } from "next";
import { ComplaintView } from "@/components/customer/complaint-view";

export const metadata: Metadata = { title: "Ajukan Komplain" };

export default async function ComplaintPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  return <ComplaintView id={orderId} />;
}
