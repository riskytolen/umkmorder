import type { Metadata } from "next";
import { RatingView } from "@/components/customer/rating-view";

export const metadata: Metadata = { title: "Beri Penilaian" };

export default async function RatingPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  return <RatingView id={orderId} />;
}
