"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Clock3, PackagePlus, Radio, Search, Truck } from "lucide-react";
import { StatusPill } from "@/components/customer/badges";
import { TrackingLookupDialog } from "@/components/customer/home/tracking-lookup-dialog";
import { CUTOFF_LABEL } from "@/lib/customer/data";
import { rupiah } from "@/lib/customer/format";
import { MINIMUM_CHARGE } from "@/lib/customer/tariff";
import type { CustomerOrder } from "@/lib/customer/types";
import { cn } from "@/lib/utils";

function ActiveOrderTracker({
  order,
  onLookup,
}: {
  order: CustomerOrder;
  onLookup: () => void;
}) {
  const completedSteps = order.timeline.filter((step) =>
    ["done", "active", "issue"].includes(step.state),
  ).length;
  const latestUpdate = [...order.timeline].reverse().find((step) => step.time)?.time;

  return (
    <article className="relative overflow-hidden rounded-[18px] border border-brand/20 bg-white p-4 shadow-[0_16px_34px_-28px_rgba(23,105,232,0.55)]">
      <div className="pointer-events-none absolute -top-10 -right-8 size-28 rounded-full bg-brand-soft/75 blur-2xl" />
      <div className="relative">
        <div className="flex items-start gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-brand-soft text-brand-deep">
            <Truck className="size-5" strokeWidth={1.9} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[9px] font-bold tracking-[0.65px] text-brand-deep uppercase">
                <span className="live-dot size-1.5 rounded-full bg-brand" /> Pesanan aktif
              </span>
              <StatusPill status={order.status} className="py-1" />
            </div>
            <h2 className="mt-1 text-[14px] font-extrabold tracking-[-0.25px]">#{order.id}</h2>
            <p className="mt-0.5 truncate text-[10.5px] text-ink-muted">
              {order.service} · Tujuan {order.dropoff.label}
            </p>
          </div>
        </div>

        <div className="mt-3 rounded-[12px] bg-[#f4f8ff] px-3 py-2.5">
          <div className="flex items-center justify-between gap-3 text-[9.5px]">
            <span className="font-semibold text-ink-soft">Progres pengiriman</span>
            <span className="font-bold text-brand-deep">
              {completedSteps}/{order.timeline.length} tahap
            </span>
          </div>
          <div className="mt-2 grid grid-flow-col gap-1" aria-hidden="true">
            {order.timeline.map((step) => (
              <span
                key={step.key}
                className={cn(
                  "h-1.5 rounded-full bg-line-strong",
                  step.state === "done" && "bg-brand",
                  step.state === "active" && "bg-brand",
                  step.state === "issue" && "bg-danger",
                )}
              />
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between gap-2 text-[9px] text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <Clock3 className="size-3" /> Jadwal {order.scheduleWindow}
            </span>
            {latestUpdate ? <span>Diperbarui {latestUpdate} WIB</span> : null}
          </div>
        </div>

        <div className="mt-3 flex gap-2">
          <Link
            href={`/pesanan/${order.id}`}
            className="brand-gradient flex h-10 flex-1 items-center justify-center gap-1.5 rounded-[11px] text-[10.5px] font-bold text-white transition-transform active:scale-[0.99]"
          >
            Lacak Sekarang <ArrowRight className="size-3.5" />
          </Link>
          <button
            type="button"
            onClick={onLookup}
            className="flex h-10 items-center justify-center gap-1.5 rounded-[11px] border border-line-strong bg-white px-3 text-[10px] font-semibold text-ink-soft transition-colors active:bg-brand-mist"
          >
            <Search className="size-3.5" /> Nomor Lain
          </button>
        </div>
      </div>
    </article>
  );
}

function EmptyOrderTracker({ onLookup }: { onLookup: () => void }) {
  return (
    <article className="rounded-[18px] border border-brand/20 bg-white p-4 shadow-[0_16px_34px_-28px_rgba(23,105,232,0.45)]">
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-brand-soft text-brand-deep">
          <Radio className="size-5" strokeWidth={1.9} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-[14px] font-extrabold tracking-[-0.25px]">Lacak Pesanan</h2>
          <p className="mt-1 text-[10.5px] leading-relaxed text-ink-muted">
            Masukkan nomor pesanan untuk melihat posisi dan progres paket Anda.
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onLookup}
        className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-[11px] border border-brand/25 bg-brand-mist text-[10.5px] font-bold text-brand-deep transition-colors active:bg-brand-soft"
      >
        <Search className="size-3.5" /> Lacak dengan Nomor Pesanan
      </button>
    </article>
  );
}

export function PrimaryActionHub({
  activeOrder,
  orders,
  onStartOrder,
}: {
  activeOrder?: CustomerOrder;
  orders: CustomerOrder[];
  onStartOrder: () => void;
}) {
  const [lookupOpen, setLookupOpen] = useState(false);

  return (
    <>
      <section aria-labelledby="primary-actions-heading">
        <div className="mb-2.5 flex items-center justify-between gap-3">
          <h2 id="primary-actions-heading" className="text-[13px] font-bold tracking-[-0.2px]">
            Mulai dari sini
          </h2>
          <span className="rounded-full bg-brand-soft px-2.5 py-1 text-[8.5px] font-bold tracking-[0.4px] text-brand-dark uppercase">
            Same Day Delivery
          </span>
        </div>

        <div className="grid gap-2.5">
          <button
            type="button"
            onClick={onStartOrder}
            className="cta-shadow brand-gradient group relative min-h-[112px] overflow-hidden rounded-[18px] p-4 text-left text-white transition-transform active:scale-[0.995]"
          >
            <span className="pointer-events-none absolute -top-10 -right-6 size-32 rounded-full bg-white/10" />
            <span className="pointer-events-none absolute right-12 -bottom-14 size-28 rounded-full border-[18px] border-white/[0.06]" />
            <span className="relative flex items-start gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-white/15 ring-1 ring-white/15">
                <PackagePlus className="size-5" strokeWidth={2} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[9px] font-semibold tracking-[0.9px] text-white/75 uppercase">
                  Kirim sekarang
                </span>
                <span className="mt-0.5 block text-[17px] font-extrabold tracking-[-0.45px]">
                  Pesan Baru
                </span>
                <span className="mt-1 block text-[10.5px] font-medium text-white/85">
                  Frozen &amp; Chilled · Mulai {rupiah(MINIMUM_CHARGE)}
                </span>
              </span>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-brand-deep transition-transform group-active:translate-x-0.5">
                <ArrowRight className="size-4" />
              </span>
            </span>
            <span className="relative mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-1 text-[9px] font-semibold text-white/90">
              <Clock3 className="size-3" /> Pesan sebelum {CUTOFF_LABEL} untuk pengiriman hari ini
            </span>
          </button>

          {activeOrder ? (
            <ActiveOrderTracker order={activeOrder} onLookup={() => setLookupOpen(true)} />
          ) : (
            <EmptyOrderTracker onLookup={() => setLookupOpen(true)} />
          )}
        </div>
      </section>

      <TrackingLookupDialog
        open={lookupOpen}
        onOpenChange={setLookupOpen}
        orders={orders}
      />
    </>
  );
}
