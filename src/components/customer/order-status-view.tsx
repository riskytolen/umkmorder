"use client";

import Link from "next/link";
import { useOrder } from "@/providers/order-provider";
import { MobileHeader } from "./headers";
import { ServiceIcon, StatusPill, StatusIcon } from "./badges";
import { OrderTimeline } from "./order-timeline";
import { DriverCard, DriverPending } from "./driver-card";
import { CtaLink } from "./cta";
import {
  CalendarDays,
  Clock3,
  MessageSquareWarning,
  Share2,
  Star,
  Wallet,
} from "lucide-react";
import { toast } from "sonner";
import { rupiah, weightLabel } from "@/lib/customer/format";
import {
  orderStatusDescription,
  orderStatusHeadline,
  orderStatusLabel,
} from "@/lib/customer/status";
import type { CustomerOrder } from "@/lib/customer/types";

function etaLabel(order: CustomerOrder) {
  switch (order.status) {
    case "Pengantaran":
      return "Hari ini, ± 17.30 WIB";
    case "Pickup":
      return "Hari ini, ± 1 jam lagi";
    case "Divalidasi":
      return "Menunggu penjemputan kurir";
    case "Menunggu":
      return "Setelah pesanan divalidasi";
    case "Selesai": {
      const done = order.timeline.find((step) => step.key === "terkirim");
      return done?.time ? `Terkirim ${done.time} WIB` : "Sudah diterima";
    }
    default:
      return "—";
  }
}

function ShareButton() {
  return (
    <button
      type="button"
      aria-label="Bagikan pesanan"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          toast.success("Link pesanan disalin");
        } catch {
          toast.info("Salin tautan dari address bar browser Anda");
        }
      }}
      className="grid size-9 place-items-center rounded-full border border-line bg-white text-ink-soft"
    >
      <Share2 className="size-[17px]" />
    </button>
  );
}

export function OrderStatusView({ id }: { id: string }) {
  const { orders } = useOrder();
  const order = orders.find((item) => item.id === id);

  if (!order) {
    return (
      <>
        <MobileHeader title="Status Pesanan" backHref="/riwayat" />
        <div className="px-4 py-12 text-center">
          <p className="text-[13px] font-bold">Pesanan tidak ditemukan</p>
          <p className="mx-auto mt-1 max-w-[260px] text-[10.5px] leading-relaxed text-ink-muted">
            Pesanan mungkin sudah lama atau tautannya tidak lagi berlaku.
          </p>
          <Link
            href="/riwayat"
            className="brand-gradient mt-4 inline-flex h-10 items-center rounded-[11px] px-4 text-[11.5px] font-bold text-white"
          >
            Lihat riwayat
          </Link>
        </div>
      </>
    );
  }

  const tone =
    order.status === "Bermasalah"
      ? "bg-danger text-white"
      : order.status === "Pengantaran"
        ? "bg-brand text-white"
        : order.status === "Selesai"
          ? "bg-success text-white"
          : order.status === "Dibatalkan"
            ? "bg-[#f0f2f2] text-[#7d8ba0]"
            : "bg-white text-brand-deep ring-1 ring-[#cfe0ff]";

  return (
    <>
      <MobileHeader
        title="Status Pesanan"
        subtitle={`#${order.id}`}
        backHref="/riwayat"
        action={<ShareButton />}
      />

      <div className="px-4 pb-8">
        <section className="panel overflow-hidden border border-line/70">
          <div className="relative bg-gradient-to-br from-[#f3f8ff] to-[#e3edff] p-4">
            <div className="flex items-start gap-3">
              <span className={`grid size-11 shrink-0 place-items-center rounded-full ${tone}`}>
                <StatusIcon status={order.status} className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[9px] font-semibold tracking-[0.5px] text-ink-muted uppercase">
                  {orderStatusLabel[order.status]}
                </p>
                <h1 className="mt-0.5 text-[15px] leading-tight font-extrabold tracking-[-0.3px] text-[#0e2f5e]">
                  {orderStatusHeadline[order.status]}
                </h1>
                <p className="mt-1 text-[10px] leading-relaxed text-[#5a6f8c]">
                  {orderStatusDescription[order.status]}
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1.5 rounded-[10px] bg-white/80 px-2.5 py-2">
              <Clock3 className="size-3.5 text-brand-deep" />
              <span className="text-[9px] text-ink-muted">Estimasi</span>
              <b className="ml-auto text-[10px] font-bold text-[#0e2f5e]">
                {etaLabel(order)}
              </b>
            </div>
          </div>
        </section>

        {order.status === "Bermasalah" && order.issue ? (
          <section className="mt-3 flex items-start gap-2.5 rounded-[14px] border border-[#f6d3cd] bg-danger-soft p-3.5">
            <MessageSquareWarning className="mt-0.5 size-4 shrink-0 text-[#b6483f]" />
            <div className="text-[10px] leading-relaxed text-[#8f3b34]">
              <b className="block font-semibold">Kendala pengiriman</b>
              {order.issue}
            </div>
          </section>
        ) : null}

        <section className="panel mt-3 border border-line/70 p-4">
          <h2 className="mb-3 text-[12.5px] font-bold">Perjalanan Pesanan</h2>
          <OrderTimeline steps={order.timeline} />
        </section>

        <div className="mt-3">
          {order.driver ? (
            <DriverCard driver={order.driver} orderId={order.id} />
          ) : (
            <DriverPending />
          )}
        </div>

        <section className="panel mt-3 border border-line/70 p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[12.5px] font-bold">Detail Pesanan</h2>
            <StatusPill status={order.status} />
          </div>

          <div className="mt-3 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <ServiceIcon service={order.service} size="sm" />
              <div className="min-w-0 flex-1">
                <b className="block truncate text-[11px] font-semibold">{order.description}</b>
                <p className="mt-0.5 text-[9.5px] text-ink-muted">
                  {order.service} · {weightLabel(order.weightKg)} · {order.packageCount}{" "}
                  {order.packageUnit}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 border-t border-line pt-2.5 text-[10px]">
              <CalendarDays className="mt-0.5 size-3.5 shrink-0 text-ink-muted" />
              <div className="flex-1">
                <span className="text-ink-muted">Jadwal pengambilan</span>
                <b className="mt-0.5 block text-[10.5px] font-semibold">
                  {order.scheduleLabel} · {order.scheduleWindow}
                </b>
              </div>
            </div>

            <div className="flex items-start gap-2 border-t border-line pt-2.5 text-[10px]">
              <Wallet className="mt-0.5 size-3.5 shrink-0 text-ink-muted" />
              <div className="flex-1">
                <span className="text-ink-muted">Pembayaran</span>
                <b className="mt-0.5 block text-[10.5px] font-semibold">
                  {order.paymentMethod} · {rupiah(order.quote.total)}
                </b>
              </div>
            </div>

            <div className="flex items-start gap-2 border-t border-line pt-2.5 text-[10px]">
              <span className="mt-1 size-2 shrink-0 rounded-full bg-info" />
              <div className="flex-1">
                <span className="text-ink-muted">Alamat antar</span>
                <b className="mt-0.5 block text-[10.5px] font-semibold">
                  {order.dropoff.label}
                </b>
                <p className="mt-0.5 text-[9.5px] leading-snug text-ink-muted">
                  {order.dropoff.detail}, {order.dropoff.city}
                </p>
              </div>
            </div>

            {order.notes ? (
              <p className="rounded-[10px] bg-[#f7f9fd] px-2.5 py-2 text-[9.5px] leading-relaxed text-ink-muted">
                Catatan: {order.notes}
              </p>
            ) : null}
          </div>
        </section>

        {order.status === "Selesai" ? (
          <section className="panel mt-3 border border-line/70 p-4">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-full bg-warn-soft text-[#c28a1c]">
                <Star className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <b className="block text-[11.5px] font-bold">
                  {order.rating ? "Penilaian Anda" : "Bagaimana pengalaman Anda?"}
                </b>
                <p className="mt-0.5 text-[9.5px] text-ink-muted">
                  {order.rating
                    ? `Terima kasih, Anda memberi ${order.rating}/5 bintang.`
                    : "Bantu kami menjaga kualitas layanan."}
                </p>
              </div>
            </div>
            {order.rating ? (
              <div className="mt-2 flex gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className={
                      index < (order.rating ?? 0)
                        ? "size-4 fill-[#f5a524] text-[#f5a524]"
                        : "size-4 text-line-strong"
                    }
                  />
                ))}
              </div>
            ) : (
              <CtaLink href={`/penilaian/${order.id}`} className="mt-3 h-10 text-[11.5px]">
                Beri Penilaian
              </CtaLink>
            )}
          </section>
        ) : null}

        <Link
          href={`/komplain/${order.id}`}
          className="mt-3 flex items-center gap-2.5 rounded-[14px] border border-line bg-white p-3.5"
        >
          <span className="grid size-8 place-items-center rounded-full bg-[#f4f7fc] text-ink-muted">
            <MessageSquareWarning className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <b className="block text-[11px] font-semibold">
              {order.complaint ? "Komplain sedang diproses" : "Ajukan Komplain"}
            </b>
            <p className="mt-0.5 text-[9.5px] text-ink-muted">
              Ada kendala pada pesanan ini? Kami siap membantu.
            </p>
          </div>
          <span className="text-[9px] font-semibold text-brand-deep">Buka</span>
        </Link>

        {order.status === "Selesai" ? (
          <div className="mt-3">
            <CtaLink href="/pesan/barang" className="h-11 text-[12px]">
              Pesan Lagi
            </CtaLink>
          </div>
        ) : null}
      </div>
    </>
  );
}
