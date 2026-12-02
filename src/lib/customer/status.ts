import type { OrderStatus } from "./types";

export const orderStatusLabel: Record<OrderStatus, string> = {
  Menunggu: "Menunggu Validasi",
  Divalidasi: "Dijadwalkan",
  Pickup: "Menuju Jemput",
  Pengantaran: "Dalam Pengantaran",
  Selesai: "Terkirim",
  Bermasalah: "Ada Kendala",
  Dibatalkan: "Dibatalkan",
};

export const orderStatusClass: Record<OrderStatus, string> = {
  Menunggu: "bg-warn-soft text-[#a87313]",
  Divalidasi: "bg-brand-soft text-brand-dark",
  Pickup: "bg-brand-soft text-brand-dark",
  Pengantaran: "bg-brand-soft text-brand-dark",
  Selesai: "bg-success-soft text-success-dark",
  Bermasalah: "bg-danger-soft text-[#b6483f]",
  Dibatalkan: "bg-[#f0f2f2] text-[#69788c]",
};

export const orderStatusHeadline: Record<OrderStatus, string> = {
  Menunggu: "Pesanan sedang divalidasi",
  Divalidasi: "Pesanan sudah dijadwalkan",
  Pickup: "Kurir menuju lokasi jemput",
  Pengantaran: "Pesanan sedang diantar",
  Selesai: "Pesanan sudah diterima",
  Bermasalah: "Pesanan butuh perhatian",
  Dibatalkan: "Pesanan dibatalkan",
};

export const orderStatusDescription: Record<OrderStatus, string> = {
  Menunggu: "Tim JAMS mengecek detail dan jadwal pengambilan Anda.",
  Divalidasi: "Jadwal pengambilan sudah dikonfirmasi, menunggu kurir.",
  Pickup: "Kurir sedang menuju lokasi pengambilan barang.",
  Pengantaran: "Barang sudah diambil dan dalam perjalanan ke penerima.",
  Selesai: "Terima kasih sudah menggunakan JAMS Logistics.",
  Bermasalah: "Tim customer service akan segera menghubungi Anda.",
  Dibatalkan: "Pesanan tidak dilanjutkan. Silakan buat pesanan baru.",
};

export const isActiveOrder = (status: OrderStatus) =>
  !["Selesai", "Dibatalkan"].includes(status);

export const isFinishedOrder = (status: OrderStatus) => status === "Selesai";
