"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MessageSquareWarning, Star } from "lucide-react";
import { TabHeader } from "./headers";
import { OrderCard } from "./order-card";
import { isActiveOrder } from "@/lib/customer/status";
import { useOrder } from "@/providers/order-provider";
import { cn } from "@/lib/utils";

type Filter = "Semua" | "Berjalan" | "Selesai" | "Dibatalkan";

const filters: Filter[] = ["Semua", "Berjalan", "Selesai", "Dibatalkan"];

export function HistoryView() {
  const { orders } = useOrder();
  const [filter, setFilter] = useState<Filter>("Semua");

  const counts = useMemo(
    () => ({
      Semua: orders.length,
      Berjalan: orders.filter((order) => isActiveOrder(order.status)).length,
      Selesai: orders.filter((order) => order.status === "Selesai").length,
      Dibatalkan: orders.filter((order) => order.status === "Dibatalkan").length,
    }),
    [orders],
  );

  const filtered = useMemo(() => {
    if (filter === "Semua") return orders;
    if (filter === "Berjalan") return orders.filter((order) => isActiveOrder(order.status));
    return orders.filter((order) => order.status === filter);
  }, [orders, filter]);

  const unrated = orders.find(
    (order) => order.status === "Selesai" && !order.rating,
  );
  const complaintTarget = orders.find((order) => order.status === "Selesai") ?? orders[0];

  return (
    <div className="pb-5">
      <TabHeader
        title="Riwayat Pesanan"
        subtitle="Semua pengiriman Anda"
        backHref="/"
      />

      <div className="no-scrollbar mt-1 flex gap-1.5 overflow-x-auto px-4 pb-1">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={cn(
              "inline-flex h-8 shrink-0 items-center gap-1 rounded-full px-3 text-[10.5px] font-semibold transition-colors",
              filter === item
                ? "brand-gradient text-white"
                : "border border-line bg-white text-ink-muted",
            )}
          >
            {item}
            <span
              className={cn(
                "rounded-full px-1 text-[8.5px]",
                filter === item ? "bg-white/20 text-white" : "bg-[#f2f5fb] text-ink-muted",
              )}
            >
              {counts[item]}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-col gap-2.5 px-4">
        {filtered.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}

        {!filtered.length ? (
          <div className="rounded-[16px] border border-dashed border-line-strong bg-white/70 px-4 py-10 text-center">
            <p className="text-[12px] font-bold">Belum ada pesanan</p>
            <p className="mx-auto mt-1 max-w-[240px] text-[10.5px] leading-relaxed text-ink-muted">
              Pesanan dengan status ini belum tersedia. Mulai kirim barang Anda sekarang.
            </p>
            <Link
              href="/pesan/barang"
              className="brand-gradient mt-3 inline-flex h-9 items-center rounded-[10px] px-4 text-[11px] font-bold text-white"
            >
              Buat pesanan
            </Link>
          </div>
        ) : null}
      </div>

      {unrated ? (
        <div className="mt-2.5 px-4">
          <Link
            href={`/penilaian/${unrated.id}`}
            className="flex items-center gap-2.5 rounded-[14px] border border-line bg-white p-3.5"
          >
            <span className="grid size-8 place-items-center rounded-full bg-warn-soft text-[#c28a1c]">
              <Star className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <b className="block text-[11px] font-semibold">Beri Penilaian</b>
              <p className="mt-0.5 text-[9.5px] text-ink-muted">
                Bagikan pengalaman pengiriman Anda.
              </p>
            </div>
            <span className="text-[9px] font-semibold text-brand-deep">Buka</span>
          </Link>
        </div>
      ) : null}

      {complaintTarget ? (
        <div className="mt-2.5 px-4">
          <Link
            href={`/komplain/${complaintTarget.id}`}
            className="flex items-center gap-2.5 rounded-[14px] border border-line bg-white p-3.5"
          >
            <span className="grid size-8 place-items-center rounded-full bg-[#f4f7fc] text-ink-muted">
              <MessageSquareWarning className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <b className="block text-[11px] font-semibold">Ajukan Komplain</b>
              <p className="mt-0.5 text-[9.5px] text-ink-muted">
                Ada kendala pada pesanan? Kami siap membantu.
              </p>
            </div>
            <span className="text-[9px] font-semibold text-brand-deep">Buka</span>
          </Link>
        </div>
      ) : null}
    </div>
  );
}
