"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Bell,
  Check,
  Clock3,
  Info,
  ShieldCheck,
  Snowflake,
  Thermometer,
  Zap,
} from "lucide-react";
import { Brand } from "@/components/customer/brand";
import { HeroSection } from "@/components/customer/home/hero-section";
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

const quickServices = [
  {
    label: "Frozen",
    icon: Snowflake,
    tile: "bg-info-soft text-info",
    service: "Frozen" as ServiceType,
  },
  {
    label: "Chilled",
    icon: Thermometer,
    tile: "bg-brand-soft text-brand-deep",
    service: "Chilled" as ServiceType,
  },
  {
    label: "Same Day",
    icon: Zap,
    tile: "bg-warn-soft text-[#c28a1c]",
    service: null,
  },
  {
    label: "Aman",
    icon: ShieldCheck,
    tile: "bg-[#eef7f3] text-[#3f8f78]",
    service: null,
  },
];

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
  const latest = active ?? orders[0];

  function startOrder(service: ServiceType | null) {
    resetDraft();
    if (service) updateDraft({ service });
    router.push("/pesan/barang");
  }

  return (
    <div className="pb-2">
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
        <HeroSection order={active} />
      </div>

      <div className="mt-2.5 flex gap-2 px-4">
        {active ? (
          <>
            <Link
              href={`/pesanan/${active.id}`}
              className="cta-shadow brand-gradient flex h-11 flex-1 items-center justify-center gap-2 rounded-[13px] text-[12px] font-bold text-white transition-transform active:scale-[0.995]"
            >
              Lacak Pesanan <ArrowRight className="size-4" />
            </Link>
            <button
              type="button"
              onClick={() => startOrder(null)}
              className="h-11 shrink-0 rounded-[13px] border border-line-strong bg-white px-4 text-[11px] font-bold text-ink-soft transition-colors active:bg-brand-mist"
            >
              Pesan Baru
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => startOrder(null)}
            className="cta-shadow brand-gradient flex h-11 flex-1 items-center justify-center gap-2 rounded-[13px] text-[12px] font-bold text-white transition-transform active:scale-[0.995]"
          >
            Pesan Sekarang <ArrowRight className="size-4" />
          </button>
        )}
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2 px-4">
        {quickServices.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => startOrder(item.service)}
              className="flex h-full flex-col items-center gap-1.5 rounded-[14px] border border-line/70 bg-white px-1 py-2.5 transition-transform active:scale-[0.97]"
            >
              <span className={`grid size-9 place-items-center rounded-full ${item.tile}`}>
                <Icon className="size-[18px]" strokeWidth={1.9} />
              </span>
              <span className="text-center text-[9px] leading-tight font-semibold text-ink-soft">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 px-4">
        <div className="panel flex items-start gap-3 border border-line/70 p-3.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-warn-soft text-[#c28a1c]">
            <Clock3 className="size-[17px]" strokeWidth={1.9} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-semibold tracking-[0.5px] text-ink-muted uppercase">
              Cutoff pemesanan hari ini
            </p>
            <b className="mt-0.5 block text-[13px] font-extrabold tracking-[-0.2px]">
              Maks. {CUTOFF_LABEL}
            </b>
            <p className="mt-0.5 text-[9.5px] text-ink-muted">
              Berlaku untuk Frozen &amp; Chilled
            </p>
          </div>
          <Info className="mt-0.5 size-3.5 shrink-0 text-[#7a8783]" />
        </div>
      </div>

      <div className="mt-4 px-4">
        <SectionHeading
          title="Pesanan Terakhir"
          actionLabel="Lihat Semua"
          actionHref="/riwayat"
        />
        {latest ? (
          <OrderCard order={latest} />
        ) : (
          <div className="rounded-[16px] border border-dashed border-line-strong bg-white/70 p-5 text-center">
            <p className="text-[12px] font-semibold">Belum ada pesanan</p>
            <Link
              href="/pesan/barang"
              className="mt-1 inline-block text-[11px] font-semibold text-brand-deep"
            >
              Buat pesanan pertama →
            </Link>
          </div>
        )}
      </div>

      <div className="mt-3 px-4">
        <Link
          href="/pesan/barang"
          className="relative flex items-center gap-3 overflow-hidden rounded-[16px] border border-[#d9efe6] bg-[#effaf5] p-3.5"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-brand-deep">
            <Zap className="size-[17px]" />
          </span>
          <div className="min-w-0 flex-1">
            <b className="block text-[11px] font-bold text-[#0d3a2f]">
              Diskon 10% pesanan pertama bulan ini
            </b>
            <p className="mt-0.5 text-[9.5px] text-[#4f6b61]">
              Pakai kode <span className="font-bold">JAMSUMKMI0</span> saat checkout.
            </p>
          </div>
          <ArrowRight className="size-4 text-brand-deep" />
        </Link>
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
