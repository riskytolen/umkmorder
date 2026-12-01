import type { Metadata } from "next";
import { ConfirmView } from "@/components/customer/wizard/confirm-view";

export const metadata: Metadata = { title: "Konfirmasi Pesanan" };

export default function KonfirmasiPage() {
  return <ConfirmView />;
}
