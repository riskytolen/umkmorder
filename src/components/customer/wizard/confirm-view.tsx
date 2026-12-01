"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Banknote,
  CalendarDays,
  Check,
  Landmark,
  MapPin,
  Package,
  Pencil,
  QrCode,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import { toast } from "sonner";
import { MobileHeader } from "../headers";
import { StepProgress } from "../step-progress";
import { CtaButton, FlowContent, StickyCta } from "../cta";
import { ServiceIcon } from "../badges";
import { distanceForArea } from "@/lib/customer/data";
import { useAfterCutoff } from "@/lib/customer/cutoff";
import {
  MAX_DISTANCE_KM,
  MINIMUM_WEIGHT_KG,
  calculateQuote,
} from "@/lib/customer/tariff";
import { rupiah, weightLabel } from "@/lib/customer/format";
import { useOrder } from "@/providers/order-provider";
import type { PaymentMethod } from "@/lib/customer/types";
import { cn } from "@/lib/utils";

const methods: Array<{
  value: PaymentMethod;
  label: string;
  hint: string;
  icon: typeof Landmark;
}> = [
  { value: "Transfer", label: "Transfer", hint: "BCA / Mandiri", icon: Landmark },
  { value: "QRIS", label: "QRIS", hint: "Semua e-wallet", icon: QrCode },
  { value: "COD", label: "COD", hint: "Bayar ke kurir", icon: Banknote },
];

export function ConfirmView() {
  const router = useRouter();
  const { draft, createOrder } = useOrder();
  const [method, setMethod] = useState<PaymentMethod>("Transfer");
  const [terms, setTerms] = useState(false);
  const [createdId, setCreatedId] = useState<string | null>(null);
  const afterCutoff = useAfterCutoff();

  const weightKg = Number(draft.weightKg) || 0;
  const ready = Boolean(draft.service) && weightKg >= 0.5;

  if (createdId) {
    return (
      <>
        <MobileHeader title="Pesanan Dibuat" backHref="/riwayat" />
        <div className="px-4 py-14 text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand-soft text-brand-deep">
            <Check className="size-7" strokeWidth={2.6} />
          </span>
          <p className="mt-3 text-[14px] font-extrabold">Pesanan berhasil dibuat</p>
          <p className="mx-auto mt-1 max-w-[260px] text-[10.5px] leading-relaxed text-ink-muted">
            Nomor pesanan <b className="text-ink">#{createdId}</b>. Mengarahkan ke
            halaman status...
          </p>
          <Link
            href={`/pesanan/${createdId}`}
            className="brand-gradient mt-4 inline-flex h-10 items-center rounded-[11px] px-4 text-[11.5px] font-bold text-white"
          >
            Buka status pesanan
          </Link>
        </div>
      </>
    );
  }

  if (!ready) {
    return (
      <>
        <MobileHeader
          title="Buat Pesanan"
          subtitle="Konfirmasi"
          backHref="/pesan/barang"
        />
        <div className="px-4 py-10 text-center">
          <p className="text-[13px] font-bold">Belum ada data pesanan</p>
          <p className="mt-1 text-[10.5px] text-ink-muted">
            Mulai dari detail barang untuk membuat pesanan baru.
          </p>
          <Link
            href="/pesan/barang"
            className="brand-gradient mt-4 inline-flex h-10 items-center rounded-[11px] px-4 text-[11.5px] font-bold text-white"
          >
            Mulai pesanan
          </Link>
        </div>
      </>
    );
  }

  const distanceKm = distanceForArea(draft.dropoff.area);
  const outOfRange = distanceKm > MAX_DISTANCE_KM;
  const scheduleDate =
    afterCutoff && draft.scheduleDate === "Hari ini (SDD)"
      ? "Besok pagi"
      : draft.scheduleDate;
  const quote = calculateQuote({
    weightKg,
    service: draft.service || "Frozen",
    distanceKm,
    promoCode: draft.promoCode,
  });

  function submit() {
    if (outOfRange) {
      toast.error("Di luar jangkauan", {
        description: `Maksimal ${MAX_DISTANCE_KM} km dari titik jemput.`,
      });
      return;
    }
    if (!terms) {
      toast.error("Setujui syarat & ketentuan terlebih dahulu");
      return;
    }
    const order = createOrder(method);
    if (order) {
      setCreatedId(order.id);
      router.push(`/pesanan/${order.id}`);
    }
  }

  return (
    <>
      <MobileHeader
        title="Buat Pesanan"
        subtitle="Periksa kembali pesanan"
        backHref="/pesan/tarif"
      />
      <StepProgress current={4} />

      <FlowContent>
        <section className="panel border border-line/70 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-full bg-brand-soft text-brand-deep">
                <Package className="size-3.5" />
              </span>
              <h2 className="text-[12.5px] font-bold">Detail Barang</h2>
            </div>
            <Link
              href="/pesan/barang"
              className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-brand-deep"
            >
              <Pencil className="size-2.5" /> Ubah
            </Link>
          </div>

          <div className="mt-3 flex items-center gap-2.5 rounded-[11px] bg-[#f7faf9] p-2.5">
            <ServiceIcon service={draft.service || "Frozen"} size="sm" />
            <div className="min-w-0 flex-1">
              <b className="block truncate text-[11.5px] font-bold">{draft.description}</b>
              <p className="mt-0.5 text-[9.5px] text-ink-muted">
                {draft.service} · {weightLabel(weightKg)} · {draft.packageCount}{" "}
                {draft.packageUnit}
              </p>
            </div>
          </div>
          {draft.notes ? (
            <p className="mt-2 text-[9.5px] leading-relaxed text-ink-muted">
              Catatan: {draft.notes}
            </p>
          ) : null}
        </section>

        <section className="panel mt-3 border border-line/70 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-full bg-info-soft text-info">
                <MapPin className="size-3.5" />
              </span>
              <h2 className="text-[12.5px] font-bold">Alamat &amp; Jadwal</h2>
            </div>
            <Link
              href="/pesan/alamat"
              className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-brand-deep"
            >
              <Pencil className="size-2.5" /> Ubah
            </Link>
          </div>

          <div className="mt-3 space-y-2.5">
            <div className="flex gap-2">
              <span className="mt-1 size-2 shrink-0 rounded-full bg-brand" />
              <div className="min-w-0">
                <span className="text-[8.5px] font-semibold tracking-[0.4px] text-ink-muted uppercase">
                  Jemput
                </span>
                <b className="block truncate text-[11px] font-semibold">{draft.pickup.label}</b>
                <p className="text-[9.5px] leading-snug text-ink-muted">
                  {draft.pickup.detail}
                </p>
              </div>
            </div>
            <div className="ml-[3.5px] h-3 border-l border-dotted border-line-strong" />
            <div className="flex gap-2">
              <span className="mt-1 size-2 shrink-0 rounded-full bg-info" />
              <div className="min-w-0">
                <span className="text-[8.5px] font-semibold tracking-[0.4px] text-ink-muted uppercase">
                  Antar
                </span>
                <b className="block truncate text-[11px] font-semibold">{draft.dropoff.label}</b>
                <p className="text-[9.5px] leading-snug text-ink-muted">
                  {draft.dropoff.detail}, {draft.dropoff.city}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between rounded-[10px] bg-[#f7faf9] px-2.5 py-2 text-[10px]">
            <span className="inline-flex items-center gap-1.5 text-ink-soft">
              <CalendarDays className="size-3 text-ink-muted" /> {scheduleDate}
            </span>
            <b className="font-semibold">{draft.scheduleWindow}</b>
          </div>
        </section>

        <section className="panel mt-3 border border-line/70 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-full bg-brand-soft text-brand-deep">
                <ShieldCheck className="size-3.5" />
              </span>
              <h2 className="text-[12.5px] font-bold">Ringkasan Tarif</h2>
            </div>
            <Link
              href="/pesan/tarif"
              className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-brand-deep"
            >
              <Pencil className="size-2.5" /> Ubah
            </Link>
          </div>

          <div className="mt-3 space-y-1.5 text-[10.5px]">
            <div className="flex justify-between">
              <span className="text-ink-muted">Tarif pengiriman</span>
              <span className="font-semibold">{rupiah(quote.shippingFee)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Berat ditagih</span>
              <span className="font-semibold">
                {weightLabel(Math.max(weightKg, MINIMUM_WEIGHT_KG))}
                {quote.minimumApplied ? " (minimum)" : ""}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Jarak</span>
              <span className="font-semibold">
                {distanceKm.toLocaleString("id-ID", { maximumFractionDigits: 1 })} km
              </span>
            </div>
            {quote.discount > 0 ? (
              <div className="flex justify-between text-brand-dark">
                <span>Promo {quote.promoCode}</span>
                <span className="font-semibold">-{rupiah(quote.discount)}</span>
              </div>
            ) : null}
            {outOfRange ? (
              <div className="mt-1 flex items-start gap-1.5 rounded-[9px] bg-[#fdf1ed] p-2 text-[9px] leading-relaxed text-[#a86252]">
                <TriangleAlert className="mt-0.5 size-3 shrink-0" />
                Jarak melebihi radius maksimal {MAX_DISTANCE_KM} km dari titik jemput.
              </div>
            ) : null}
            <div className="mt-1 flex items-center justify-between border-t border-line pt-2">
              <span className="text-[11px] font-semibold">Total</span>
              <b className="text-[14px] font-extrabold tracking-[-0.3px]">
                {rupiah(quote.total)}
              </b>
            </div>
          </div>
        </section>

        <section className="panel mt-4 border border-line/70 p-4">
          <h2 className="text-[12.5px] font-bold">Metode Pembayaran</h2>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {methods.map((item) => {
              const Icon = item.icon;
              const active = method === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setMethod(item.value)}
                  aria-pressed={active}
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-[12px] border px-2 py-2.5 transition-colors",
                    active
                      ? "border-brand bg-brand-mist ring-2 ring-brand/12"
                      : "border-line-strong bg-white",
                  )}
                >
                  <Icon
                    className={cn("size-4", active ? "text-brand-dark" : "text-ink-muted")}
                    strokeWidth={1.8}
                  />
                  <b className="text-[10px] font-bold">{item.label}</b>
                  <span className="text-center text-[8px] leading-tight text-ink-muted">
                    {item.hint}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 rounded-[10px] bg-[#f7faf9] px-3 py-2 text-[9px] leading-relaxed text-ink-muted">
            {method === "Transfer"
              ? "Instruksi transfer dikirim setelah pesanan dibuat. Verifikasi maksimal 10 menit pada jam operasional."
              : method === "QRIS"
                ? "Kode QRIS muncul di halaman status pesanan dan berlaku selama 30 menit."
                : "Pembayaran tunai dilakukan saat barang diterima. Siapkan uang pas bila memungkinkan."}
          </div>
        </section>

        <label className="mt-4 flex cursor-pointer items-start gap-2.5 rounded-[14px] border border-line bg-white p-3.5">
          <input
            type="checkbox"
            checked={terms}
            onChange={(event) => setTerms(event.target.checked)}
            className="mt-0.5 size-4 shrink-0 accent-[#0f9d7a]"
          />
          <span className="text-[10px] leading-relaxed text-ink-soft">
            Saya menyetujui{" "}
            <span className="font-semibold text-brand-deep">syarat &amp; ketentuan</span>{" "}
            JAMS Logistics, termasuk kebijakan barang mudah rusak dan pembatalan.
          </span>
        </label>
      </FlowContent>

      <StickyCta
        hint={
          outOfRange
            ? `Di luar jangkauan ${MAX_DISTANCE_KM} km`
            : `Total ${rupiah(quote.total)} · ${method}`
        }
      >
        <CtaButton type="button" onClick={submit} disabled={!terms || outOfRange}>
          Buat Pesanan
        </CtaButton>
      </StickyCta>
    </>
  );
}
