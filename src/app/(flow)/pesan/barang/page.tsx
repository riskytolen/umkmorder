import type { Metadata } from "next";
import { ItemFormView } from "@/components/customer/wizard/item-form-view";

export const metadata: Metadata = { title: "Isi Detail Barang" };

export default function BarangPage() {
  return <ItemFormView />;
}
