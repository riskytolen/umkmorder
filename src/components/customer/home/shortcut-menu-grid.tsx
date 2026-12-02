"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CalendarClock,
  Calculator,
  Clock3,
  Headphones,
  History,
  MapPin,
  Route,
  Snowflake,
  Thermometer,
  UserRound,
} from "lucide-react";
import { SectionHeading } from "@/components/customer/headers";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CUTOFF_LABEL } from "@/lib/customer/data";
import { rupiah } from "@/lib/customer/format";
import {
  MAX_DISTANCE_KM,
  MINIMUM_CHARGE,
  MINIMUM_WEIGHT_KG,
  PRICE_PER_KG,
} from "@/lib/customer/tariff";
import type { ServiceType } from "@/lib/customer/types";
import { cn } from "@/lib/utils";

type Shortcut = {
  key: string;
  label: string;
  icon: typeof Snowflake;
  tile: string;
  service?: ServiceType;
  href?: string;
  action?: "tariff" | "schedule";
};

const tariffRows = [
  { icon: Route, label: "Area layanan", value: `0–${MAX_DISTANCE_KM} km` },
  { icon: Snowflake, label: "Cold chain", value: "Termasuk" },
  { icon: Clock3, label: "Cutoff hari ini", value: CUTOFF_LABEL },
  { icon: CalendarClock, label: "Setelah cutoff", value: "Hari berikutnya" },
];

export function ShortcutMenuGrid({
  onStartOrder,
}: {
  onStartOrder: (service: ServiceType | null) => void;
}) {
  const [tariffOpen, setTariffOpen] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);

  const shortcuts: Shortcut[] = [
    {
      key: "frozen",
      label: "Frozen",
      icon: Snowflake,
      tile: "bg-brand-soft text-brand-deep",
      service: "Frozen",
    },
    {
      key: "chilled",
      label: "Chilled",
      icon: Thermometer,
      tile: "bg-info-soft text-info",
      service: "Chilled",
    },
    {
      key: "schedule",
      label: "Jadwal",
      icon: CalendarClock,
      tile: "bg-[#edf3ff] text-[#3f6fcf]",
      action: "schedule",
    },
    {
      key: "history",
      label: "Riwayat",
      icon: History,
      tile: "bg-[#fff4e6] text-[#b97a1f]",
      href: "/riwayat",
    },
    {
      key: "address",
      label: "Alamat",
      icon: MapPin,
      tile: "bg-[#e9f8fb] text-[#0f7f95]",
      href: "/akun?menu=address",
    },
    {
      key: "account",
      label: "Akun",
      icon: UserRound,
      tile: "bg-[#f4efff] text-[#7757c2]",
      href: "/akun",
    },
    {
      key: "help",
      label: "Bantuan",
      icon: Headphones,
      tile: "bg-[#eaf6f8] text-[#3b8792]",
      href: "/akun?menu=help",
    },
    {
      key: "tariff",
      label: "Tarif & Area",
      icon: Calculator,
      tile: "bg-warn-soft text-[#c28a1c]",
      action: "tariff",
    },
  ];

  return (
    <>
      <div>
        <SectionHeading title="Menu Cepat" />
        <div className="relative overflow-hidden rounded-[18px] border border-line/70 bg-white p-2.5 shadow-[0_16px_32px_-30px_rgba(16,34,63,0.35)]">
          <div className="pointer-events-none absolute -top-10 -right-8 size-24 rounded-full bg-brand-soft/60 blur-2xl" />
          <div className="relative grid grid-cols-4 gap-1.5">
            {shortcuts.map((item) => {
              const Icon = item.icon;
              const shortcutClassName =
                "group flex min-h-[80px] flex-col items-center justify-center gap-1.5 rounded-[13px] px-1 py-2.5 text-center transition-[background-color,transform] duration-150 hover:bg-[#f7faff] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
              const content = (
                <>
                  <span
                    className={cn(
                      "relative grid size-9 place-items-center rounded-[11px] ring-1 ring-black/[0.035] transition-transform group-active:scale-95",
                      item.tile,
                    )}
                  >
                    <Icon className="size-[18px]" strokeWidth={1.9} />
                  </span>
                  <span className="text-center text-[9.5px] leading-[1.16] font-semibold text-ink-soft">
                    {item.label}
                  </span>
                </>
              );

              if (item.href) {
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={shortcutClassName}
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() =>
                    item.action === "tariff"
                      ? setTariffOpen(true)
                      : item.action === "schedule"
                        ? setScheduleOpen(true)
                        : onStartOrder(item.service ?? null)
                  }
                  className={shortcutClassName}
                >
                  {content}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <Dialog open={tariffOpen} onOpenChange={setTariffOpen}>
        <DialogContent
          initialFocus={() => document.getElementById("tariff-dialog-title")}
          className="max-h-[88dvh] grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-hidden p-0 sm:max-w-[440px]"
        >
          <DialogHeader className="border-b border-line px-4 py-3.5">
            <DialogTitle
              id="tariff-dialog-title"
              tabIndex={-1}
              className="text-[14px] outline-none"
            >
              Tarif &amp; Area Layanan
            </DialogTitle>
            <DialogDescription className="text-[10px] text-ink-muted">
              Berlaku untuk pengiriman Frozen dan Chilled.
            </DialogDescription>
          </DialogHeader>

          <div className="min-h-0 overflow-y-auto px-4 py-4">
            <div className="brand-gradient relative overflow-hidden rounded-[14px] p-4 text-white">
              <div className="pointer-events-none absolute -top-6 -right-6 size-24 rounded-full bg-white/10" />
              <div className="relative">
                <span className="text-[8.5px] font-semibold tracking-[1.2px] text-white/75 uppercase">
                  Tarif layanan
                </span>
                <div className="mt-1 flex items-end gap-1">
                  <b className="text-[26px] leading-none font-extrabold tracking-[-0.8px]">
                    {rupiah(PRICE_PER_KG)}
                  </b>
                  <span className="pb-0.5 text-[11px] font-semibold text-white/80">
                    /kg
                  </span>
                </div>
                <p className="mt-1.5 text-[10px] text-white/85">
                  Minimum {MINIMUM_WEIGHT_KG} kg · {rupiah(MINIMUM_CHARGE)}
                </p>
                <span className="mt-2 inline-flex rounded-full bg-white/15 px-2 py-0.5 text-[8.5px] font-semibold">
                  Frozen &amp; Chilled
                </span>
              </div>
            </div>

            <div className="mt-3 overflow-hidden rounded-[13px] border border-line/80">
              {tariffRows.map((row, index) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.label}
                    className={cn(
                      "flex items-center gap-2.5 px-3 py-2.5",
                      index !== tariffRows.length - 1 && "border-b border-line/70",
                    )}
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#f2f6fd] text-[#4f6b8a]">
                      <Icon className="size-3.5" strokeWidth={1.9} />
                    </span>
                    <span className="min-w-0 flex-1 text-[10px] font-medium text-ink-muted">
                      {row.label}
                    </span>
                    <b className="text-[10.5px] font-bold text-ink">
                      {row.value}
                    </b>
                  </div>
                );
              })}
            </div>

            <p className="mt-3 rounded-[11px] bg-[#f7f9fd] px-3 py-2.5 text-[9px] leading-relaxed text-ink-muted">
              Kota/kecamatan hanya keterangan alamat. Tarif mengikuti berat
              barang dan area layanan maksimal {MAX_DISTANCE_KM} km dari titik
              jemput.
            </p>
          </div>

          <div className="border-t border-line bg-white px-4 py-3">
            <button
              type="button"
              onClick={() => setTariffOpen(false)}
              className="brand-gradient h-10 w-full rounded-[11px] text-[11px] font-bold text-white transition-transform active:scale-[0.99]"
            >
              Mengerti
            </button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={scheduleOpen} onOpenChange={setScheduleOpen}>
        <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-[420px]">
          <DialogHeader className="border-b border-line px-4 py-4">
            <div className="mb-1 grid size-10 place-items-center rounded-[12px] bg-brand-soft text-brand-deep">
              <CalendarClock className="size-[18px]" strokeWidth={1.9} />
            </div>
            <DialogTitle className="text-[15px] font-bold">Jadwal Pickup</DialogTitle>
            <DialogDescription className="text-[10.5px] leading-relaxed text-ink-muted">
              Ketentuan pengambilan untuk layanan same-day delivery.
            </DialogDescription>
          </DialogHeader>

          <div className="p-4">
            <div className="brand-gradient relative overflow-hidden rounded-[14px] p-4 text-white">
              <div className="pointer-events-none absolute -top-7 -right-6 size-24 rounded-full bg-white/10" />
              <span className="text-[8.5px] font-semibold tracking-[1px] text-white/75 uppercase">
                Cutoff hari ini
              </span>
              <b className="mt-1 block text-[24px] leading-none font-extrabold tracking-[-0.7px]">
                {CUTOFF_LABEL}
              </b>
              <p className="mt-2 text-[10px] leading-relaxed text-white/85">
                Pesanan sebelum cutoff dapat dijadwalkan untuk pengambilan hari ini.
              </p>
            </div>

            <div className="mt-3 space-y-2">
              <div className="flex items-start gap-2.5 rounded-[12px] border border-line/80 p-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-success-soft text-success-dark">
                  <Clock3 className="size-3.5" />
                </span>
                <div>
                  <b className="block text-[10.5px] font-bold">Sebelum cutoff</b>
                  <p className="mt-0.5 text-[9.5px] leading-relaxed text-ink-muted">
                    Pickup dan pengiriman diproses pada hari yang sama.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-[12px] border border-line/80 p-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-warn-soft text-[#c28a1c]">
                  <CalendarClock className="size-3.5" />
                </span>
                <div>
                  <b className="block text-[10.5px] font-bold">Setelah cutoff</b>
                  <p className="mt-0.5 text-[9.5px] leading-relaxed text-ink-muted">
                    Pickup dijadwalkan pada hari berikutnya sesuai ketersediaan kurir.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setScheduleOpen(false)}
              className="brand-gradient mt-4 h-10 w-full rounded-[11px] text-[11px] font-bold text-white transition-transform active:scale-[0.99]"
            >
              Mengerti
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
