import type { Metadata } from "next";
import { AddressView } from "@/components/customer/wizard/address-view";

export const metadata: Metadata = { title: "Alamat Pengiriman" };

export default function AlamatPage() {
  return <AddressView />;
}
