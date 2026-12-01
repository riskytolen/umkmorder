"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BadgePercent,
  Check,
  Info,
  MapPin,
  Package,
  Route,
  Scale,
  Snowflake,
  TriangleAlert,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { MobileHeader } from "../headers";
import { StepProgress } from "../step-progress";
import { CtaButton, FlowContent, StickyCta } from "../cta";
import { ServiceIcon } from "../badges";
import { inputClass } from "../form-styles";
import { distanceForArea } from "@/lib/customer/data";
import {
  MAX_DISTANCE_KM,
  MINIMUM_WEIGHT_KG,
  PROMO_CODE,
  calculateQuote,
  isValidPromo,
} from "@/lib/customer/tariff";
import { rupiah, weightLabel } from "@/lib/customer/format";
import { useOrder } from "@/providers/order-provider";
import { cn } from "@/lib/utils";

export function TariffView() {
  const router = useRouter();
  const { draft, updateDraft } = useOrder();
  const [code, setCode] = useState(draft.promoCode ?? "");

  const weightKg = Number(draft.weightKg) || 0;
  const ready = Boolean(draft.service) && weightKg >= 0.5;

  if (!ready) {
    return (
      <>
        <MobileHeader
          title="Buat Pesanan"
          subtitle="Ringkasan tarif"
          backHref="/pesan/alamat"
        />
        <div className="px-4 py-10 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-brand-soft text-brand-deep">
            <Package className="size-6" />
          </span>
          <p className="mt-3 text-[13px] font-bold">Detail barang belum lengkap</p>
          <p className="mx-auto mt-1 max-w-[260px] text-[10.5px] leading-relaxed text-ink-muted">
            Isi jenis barang dan berat terlebih dahulu agar tarif bisa dihitung.
          </p>
          <Link
            href="/pesan/barang"
            className="brand-gradient mt-4 inline-flex h-10 items-center rounded-[11px] px-4 text-[11.5px] font-bold text-white"
          >
            Isi detail barang
          </Link>
        </div>
      </>
    );
  }

  const distanceKm = distanceForArea(draft.dropoff.area);
  const outOfRange = distanceKm > MAX_DISTANCE_KM;
  const quote = calculateQuote({
    weightKg,
    service: draft.service || "Frozen",
    distanceKm,
    promoCode: draft.promoCode,
  });

  function applyPromo() {
    if (!isValidPromo(code)) {
      toast.error("Kode promo tidak valid", {
        description: "Gunakan kode JAMSUMKMI0 untuk diskon 10%.",
      });
      return;
    }
    updateDraft({ promoCode: PROMO_CODE });
    setCode(PROMO_CODE);
    toast.success("Promo diterapkan", {
      description: "Diskon 10% (maksimal Rp10.000).",
    });
  }

  function removePromo() {
    updateDraft({ promoCode: undefined });
    setCode("");
    toast.info("Promo dihapus");
  }

  return (
    <>
      <MobileHeader
        title="Buat Pesanan"
        subtitle="Cek rincian biaya"
        backHref="/pesan/alamat"
      />
      <StepProgress current={3} />

      <FlowContent>
        <section className="panel border border-line/70 p-4">
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-full bg-brand-soft text-brand-deep">
              <Route className="size-3.5" />
            </span>
            <h2 className="text-[13px] font-bold">Ringkasan Pengiriman</h2>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="rounded-[11px] bg-[#f7faf9] px-2.5 py-2">
              <span className="flex items-center gap-1 text-[8.5px] text-ink-muted">
                <MapPin className="size-2.5" /> Jarak
              </span>
              <b className="mt-0.5 block text-[11.5px] font-bold">
                {distanceKm.toLocaleString("id-ID", { maximumFractionDigits: 1 })} km
              </b>
            </div>
            <div className="rounded-[11px] bg-[#f7faf9] px-2.5 py-2">
              <span className="flex items-center gap-1 text-[8.5px] text-ink-muted">
                <Scale className="size-2.5" /> Berat
              </span>
              <b className="mt-0.5 block text-[11.5px] font-bold">
                {weightLabel(weightKg)}
              </b>
            </div>
            <div className="rounded-[11px] bg-[#f7faf9] px-2.5 py-2">
              <span className="flex items-center gap-1 text-[8.5px] text-ink-muted">
                <Snowflake className="size-2.5" /> Layanan
              </span>
              <b className="mt-0.5 block text-[11.5px] font-bold">{draft.service}</b>
            </div>
          </div>
        </section>

        {outOfRange ? (
          <section className="mt-3 flex items-start gap-2 rounded-[13px] border border-[#f0c8bc] bg-[#fdf1ed] p-3">
            <TriangleAlert className="mt-0.5 size-3.5 shrink-0 text-[#c2553f]" />
            <div>
              <b className="block text-[10.5px] font-bold text-[#9c3f2c]">
                Di luar jangkauan
              </b>
              <p className="mt-0.5 text-[9.5px] leading-relaxed text-[#a86252]">
                Jarak{" "}
                {distanceKm.toLocaleString("id-ID", { maximumFractionDigits: 1 })} km
                melebihi radius maksimal {MAX_DISTANCE_KM} km dari titik jemput.
              </p>
            </div>
          </section>
        ) : null}

        <section className="panel mt-3 border border-line/70 p-4">
          <h2 className="text-[13px] font-bold">Rincian Tarif</h2>

          <div className="mt-3 space-y-3">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-ink-soft">Tarif per kg</span>
                <b className="text-[11.5px] font-bold">{rupiah(quote.weightCharge)}</b>
              </div>
              <p className="mt-0.5 text-[9px] text-ink-muted">
                {weightLabel(weightKg)} × {rupiah(quote.pricePerKg)}
              </p>
            </div>

            {quote.minimumApplied ? (
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-ink-soft">Penyesuaian minimum</span>
                  <b className="text-[11.5px] font-bold">
                    {rupiah(quote.shippingFee - quote.weightCharge)}
                  </b>
                </div>
                <p className="mt-0.5 text-[9px] text-ink-muted">
                  Minimum transaksi {rupiah(quote.minimumCharge)}
                </p>
              </div>
            ) : null}

            <div className="flex items-center justify-between">
              <span className="text-[11px] text-ink-soft">Penanganan cold chain</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2 py-0.5 text-[9px] font-semibold text-brand-dark">
                <Check className="size-2.5" /> Termasuk
              </span>
            </div>

            {quote.promoCode ? (
              <div className="flex items-center justify-between rounded-[10px] bg-brand-mist px-2.5 py-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-brand-dark">
                  <BadgePercent className="size-3.5" /> {quote.promoCode}
                </span>
                <b className="text-[11.5px] font-bold text-brand-dark">
                  -{rupiah(quote.discount)}
                </b>
              </div>
            ) : null}
          </div>

          <div className="mt-3 flex items-start gap-2 rounded-[11px] bg-[#f7faf9] p-2.5 text-[9px] leading-relaxed text-ink-muted">
            <Info className="mt-0.5 size-3 shrink-0" />
            Tarif {rupiah(quote.pricePerKg)}/kg sudah termasuk sampai{" "}
            {MINIMUM_WEIGHT_KG.toLocaleString("id-ID")} kg. Berat di bawah{" "}
            {MINIMUM_WEIGHT_KG.toLocaleString("id-ID")} kg dihitung minimum{" "}
            {rupiah(quote.minimumCharge)}. Frozen dan Chilled memakai tarif yang sama.
          </div>
        </section>

        <section className="panel mt-3 border border-line/70 p-4">
          <div className="flex items-center gap-2">
            <BadgePercent className="size-4 text-brand-deep" />
            <h2 className="text-[12.5px] font-bold">Kode Promo</h2>
          </div>

          {draft.promoCode ? (
            <div className="mt-2.5 flex items-center justify-between rounded-[11px] border border-brand/25 bg-brand-mist px-3 py-2.5">
              <div>
                <b className="text-[11.5px] font-bold text-brand-dark">{draft.promoCode}</b>
                <p className="mt-0.5 text-[9px] text-[#4f7a6d]">
                  Diskon 10% (maks. Rp10.000)
                </p>
              </div>
              <button
                type="button"
                onClick={removePromo}
                aria-label="Hapus promo"
                className="grid size-7 place-items-center rounded-full bg-white text-[#7d8b88]"
              >
                <X className="size-3.5" />
              </button>
            </div>
          ) : (
            <div className="mt-2.5 flex gap-2">
              <input
                value={code}
                onChange={(event) => setCode(event.target.value.toUpperCase())}
                placeholder="Masukkan kode promo"
                className={cn(inputClass, "h-11 min-w-0 flex-1 text-[11.5px] font-semibold tracking-[0.4px]")}
              />
              <button
                type="button"
                onClick={applyPromo}
                className="h-11 shrink-0 rounded-[11px] border border-brand/30 bg-brand-soft px-4 text-[11px] font-bold text-brand-dark"
              >
                Pakai
              </button>
            </div>
          )}
        </section>

        <section className="mt-3 rounded-[16px] border border-[#cdeee1] bg-gradient-to-br from-[#effbf6] to-[#e2f7ee] p-4">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-[9.5px] font-semibold tracking-[0.5px] text-[#5c7a70] uppercase">
                Total Biaya
              </span>
              <div className="mt-0.5 flex items-baseline gap-2">
                <b className="text-[24px] leading-none font-extrabold tracking-[-0.8px] text-[#0b3a2f]">
                  {rupiah(quote.total)}
                </b>
                {quote.discount > 0 ? (
                  <span className="text-[10px] text-[#8aa197] line-through">
                    {rupiah(quote.total + quote.discount)}
                  </span>
                ) : null}
              </div>
            </div>
            <ServiceIcon service={draft.service || "Frozen"} size="sm" />
          </div>
          <p className="mt-1.5 text-[9px] text-[#5c7a70]">
            Termasuk penanganan cold chain &amp; pemeriksaan suhu.
          </p>
        </section>
      </FlowContent>

      <StickyCta
        hint={
          outOfRange
            ? `Di luar jangkauan ${MAX_DISTANCE_KM} km`
            : `Total ${rupiah(quote.total)} · belum termasuk asuransi`
        }
      >
        <CtaButton
          type="button"
          onClick={() => router.push("/pesan/konfirmasi")}
          disabled={outOfRange}
        >
          Konfirmasi Pesanan
        </CtaButton>
      </StickyCta>
    </>
  );
}
