import { ArrowRight, Clock3, Route, Snowflake } from "lucide-react";
import { MapVisual } from "./map-visual";
import { StatusPill } from "../badges";
import { SERVICE_META } from "@/lib/customer/data";
import type { CustomerOrder } from "@/lib/customer/types";

function shortEta(order?: CustomerOrder) {
  if (!order) return "Hari ini";
  switch (order.status) {
    case "Pengantaran":
      return "17.30";
    case "Pickup":
      return "±1 jam";
    case "Selesai":
      return "Terkirim";
    default:
      return "Hari ini";
  }
}

export function HeroSection({ order }: { order?: CustomerOrder }) {
  const distance = order?.distanceKm ?? 12.4;
  const service = order?.service ?? "Frozen";
  const temperature = SERVICE_META[service].temperature;
  const shortName = (value?: string, fallback = "") =>
    (value || fallback).split(" ").slice(0, 2).join(" ");
  const pickup = shortName(order?.pickup.label, "Dapur UMKM");
  const dropoff = shortName(order?.dropoff.label, "Katering Sehat");

  return (
    <section className="relative isolate overflow-hidden rounded-[22px] border border-[#d5e7f5] bg-[linear-gradient(120deg,#f7fbff_0%,#eaf5ff_58%,#dceefa_100%)] p-3.5 shadow-[0_18px_36px_-28px_rgba(24,74,120,0.38)] sm:p-4">
      <div className="pointer-events-none absolute -right-10 -top-16 size-44 rounded-full bg-white/55 blur-3xl" />

      <div className="relative grid min-h-[224px] grid-cols-[minmax(0,0.9fr)_minmax(132px,1.1fr)] items-stretch gap-1.5 sm:min-h-[240px] sm:grid-cols-[minmax(0,0.92fr)_minmax(176px,1.15fr)] sm:gap-2">
        <div className="z-10 flex min-w-0 flex-col py-0.5">
          <div className="flex items-center gap-1.5">
            <span className="relative flex size-1.5 shrink-0">
              <span className="absolute inline-flex size-full rounded-full bg-brand opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
            </span>
            <span className="text-[8px] font-extrabold tracking-[0.85px] text-[#174a7c] uppercase">
              Same Day Delivery
            </span>
          </div>

          <h2 className="mt-2 max-w-[170px] text-[18px] leading-[1.08] font-extrabold tracking-[-0.7px] text-[#123d32] sm:text-[20px]">
            Frozen &amp; chilled,
            <span className="block text-[#1769e8]">suhu terjaga.</span>
          </h2>
          <p className="mt-1.5 max-w-[150px] text-[8.5px] leading-[1.45] text-[#526d63] sm:max-w-[175px] sm:text-[9.5px]">
            Rantai dingin dari pickup sampai pelanggan.
          </p>

          <div className="mt-auto pt-2">
            <div className="flex min-w-0 items-center gap-1 text-[7px] font-bold text-[#425e54] sm:text-[8px]">
              <span className="size-1 shrink-0 rounded-full bg-brand" />
              <span className="truncate">{pickup}</span>
              <ArrowRight className="size-2 shrink-0 text-[#879991]" />
              <span className="size-1 shrink-0 rounded-full bg-info" />
              <span className="truncate">{dropoff}</span>
            </div>
            <div className="mt-1.5 grid grid-cols-2 gap-x-1.5 gap-y-1 text-[7.5px] font-semibold text-[#526d63] sm:flex sm:items-center sm:gap-2.5 sm:text-[8px]">
              <span className="inline-flex items-center gap-1">
                <Route className="size-2.5 text-[#1769e8]" />
                {distance.toLocaleString("id-ID", { maximumFractionDigits: 1 })} km
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock3 className="size-2.5 text-[#1769e8]" />
                {shortEta(order)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Snowflake className="size-2.5 text-[#1769e8]" />
                {temperature}
              </span>
            </div>
          </div>
        </div>

        <div className="relative min-w-0 overflow-hidden rounded-[16px] border border-white/70 bg-[radial-gradient(ellipse_at_48%_43%,#ffffff_0%,#eaf4ff_52%,#dfeaf8_100%)]">
          <MapVisual className="absolute inset-0" />
          {order ? (
            <div className="absolute top-1.5 right-1.5 z-10 origin-top-right scale-[0.78]">
              <StatusPill status={order.status} />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
