"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Bell,
  Check,
  Zap,
} from "lucide-react";
import { Brand } from "@/components/customer/brand";
import { BannerCarousel } from "@/components/customer/home/banner-carousel";
import { PrimaryActionHub } from "@/components/customer/home/primary-action-hub";
import { ShortcutMenuGrid } from "@/components/customer/home/shortcut-menu-grid";
import { OrderCard } from "@/components/customer/order-card";
import { SectionHeading } from "@/components/customer/headers";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CUTOFF_LABEL } from "@/lib/customer/data";
import { isActiveOrder } from "@/lib/customer/status";
import { useOrder } from "@/providers/order-provider";
import type { ServiceType } from "@/lib/customer/types";

const notifications = [
  {
    title: "Pesanan JMS-24568 dalam pengantaran",
    detail: "Estimasi tiba hari ini pukul 17.30 WIB.",
    time: "16.10",
  },
  {
    title: "Promo 10% masih aktif",
    detail: "Gunakan kode JAMSUMKMI0 untuk pesanan berikutnya.",
    time: "09.00",
  },
  {
    title: "Cutoff pengambilan hari ini",
    detail: `Pesan sebelum ${CUTOFF_LABEL} agar dikirim hari ini.`,
    time: "07.30",
  },
];

export function HomeView() {
  const router = useRouter();
  const { orders, updateDraft, resetDraft } = useOrder();
  const [notifOpen, setNotifOpen] = useState(false);

  const active = useMemo(
    () => orders.find((order) => isActiveOrder(order.status)),
    [orders],
  );
  const latest = active
    ? orders.find((order) => !isActiveOrder(order.status))
    : orders[0];

  function startOrder(service: ServiceType | null) {
    resetDraft();
    if (service) updateDraft({ service });
    router.push("/pesan/barang");
  }

  return (
    <div className="pb-5">
      <header className="flex items-center justify-between px-4 pt-4 pb-2">
        <Brand />
        <button
          type="button"
          onClick={() => setNotifOpen(true)}
          aria-label="Notifikasi"
          className="relative grid size-9 place-items-center rounded-full border border-line bg-white text-ink-soft transition-colors active:bg-brand-soft"
        >
          <Bell className="size-[18px]" strokeWidth={1.9} />
          <span className="absolute top-2 right-2 size-2 rounded-full border-2 border-white bg-[#ef8f5b]" />
        </button>
      </header>

      <div className="mt-2 px-4">
        <BannerCarousel />
      </div>

      <div className="mt-3.5 px-4">
        <PrimaryActionHub
          activeOrder={active}
          orders={orders}
          onStartOrder={() => startOrder(null)}
        />
      </div>

      <div className="mt-4 px-4">
        <ShortcutMenuGrid onStartOrder={startOrder} />
      </div>

      <div className="mt-3 px-4">
        <button
          type="button"
          onClick={() => startOrder(null)}
          className="relative flex w-full items-center gap-3 overflow-hidden rounded-[16px] border border-[#d6e4ff] bg-[#f2f7ff] p-3.5"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-brand-deep">
            <Zap className="size-[17px]" />
          </span>
          <div className="min-w-0 flex-1">
            <b className="block text-left text-[11.5px] font-bold text-[#102a56]">
              Diskon 10% pesanan pertama bulan ini
            </b>
            <p className="mt-0.5 text-left text-[10px] text-[#526a8a]">
              Pakai kode <span className="font-bold">JAMSUMKMI0</span> saat checkout.
            </p>
          </div>
          <ArrowRight className="size-4 text-brand-deep" />
        </button>
      </div>

      <div className="mt-4 px-4">
        <SectionHeading
          title={active ? "Riwayat Terbaru" : "Pesanan Terakhir"}
          actionLabel="Lihat Semua"
          actionHref="/riwayat"
        />
        {latest ? (
          <OrderCard order={latest} />
        ) : (
          <div className="rounded-[16px] border border-dashed border-line-strong bg-white/70 p-5 text-center">
            <p className="text-[12px] font-semibold">Belum ada riwayat pesanan</p>
            <button
              type="button"
              onClick={() => startOrder(null)}
              className="mt-1 text-[11px] font-semibold text-brand-deep"
            >
              Buat pesanan pertama →
            </button>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-center gap-1.5 px-4 pb-2 text-[9px] text-ink-muted">
        <Check className="size-3" /> Harga transparan, tanpa biaya tersembunyi
      </div>

      <Dialog open={notifOpen} onOpenChange={setNotifOpen}>
        <DialogContent className="gap-0 p-0 sm:max-w-[92%]">
          <DialogHeader className="border-b border-line px-4 py-3.5">
            <DialogTitle className="text-[14px]">Notifikasi</DialogTitle>
            <DialogDescription className="text-[10.5px] text-ink-muted">
              Aktivitas terbaru pesanan dan promo Anda.
            </DialogDescription>
          </DialogHeader>
          <div>
            {notifications.map((item) => (
              <div
                key={item.title}
                className="flex gap-2.5 border-b border-line/70 px-4 py-3 last:border-0"
              >
                <span className="mt-1 size-1.5 shrink-0 rounded-full bg-brand" />
                <div className="min-w-0">
                  <b className="block text-[11px] leading-snug font-semibold">{item.title}</b>
                  <p className="mt-0.5 text-[10px] leading-snug text-ink-muted">{item.detail}</p>
                  <span className="mt-1 block text-[9px] text-ink-muted">{item.time} WIB</span>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
