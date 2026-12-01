import type { Metadata } from "next";
import { OrderStatusView } from "@/components/customer/order-status-view";

export const metadata: Metadata = { title: "Status Pesanan" };

export default async function OrderStatusPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <OrderStatusView id={id} />;
}
