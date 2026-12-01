import type { Metadata } from "next";
import { TariffView } from "@/components/customer/wizard/tariff-view";

export const metadata: Metadata = { title: "Ringkasan Tarif" };

export default function TarifPage() {
  return <TariffView />;
}
