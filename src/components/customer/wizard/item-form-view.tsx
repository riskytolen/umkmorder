"use client";

import { useRouter } from "next/navigation";
import { ChevronDown, Info, Package, Snowflake, Thermometer } from "lucide-react";
import { toast } from "sonner";
import { MobileHeader } from "../headers";
import { StepProgress } from "../step-progress";
import { StickyCta, CtaButton, FlowContent } from "../cta";
import { ServiceIcon } from "../badges";
import {
  helperClass,
  inputClass,
  labelClass,
  selectClass,
  textareaClass,
} from "../form-styles";
import { PACKAGE_UNITS, SERVICE_META } from "@/lib/customer/data";
import { MINIMUM_WEIGHT_KG } from "@/lib/customer/tariff";
import { useOrder } from "@/providers/order-provider";
import type { ServiceType } from "@/lib/customer/types";
import { cn } from "@/lib/utils";

const services: ServiceType[] = ["Frozen", "Chilled"];

const tempIcon = {
  snow: Snowflake,
  thermometer: Thermometer,
};

export function ItemFormView() {
  const router = useRouter();
  const { draft, updateDraft } = useOrder();

  const weight = Number(draft.weightKg);
  const valid =
    Boolean(draft.service) &&
    draft.description.trim().length >= 3 &&
    Number.isFinite(weight) &&
    weight >= MINIMUM_WEIGHT_KG &&
    Number(draft.packageCount) >= 1;

  const meta = draft.service ? SERVICE_META[draft.service] : null;
  const TempIcon = meta ? tempIcon[meta.icon] : Info;

  function handleNext() {
    if (!valid) {
      toast.error("Lengkapi detail barang terlebih dahulu");
      return;
    }
    router.push("/pesan/alamat");
  }

  return (
    <>
      <MobileHeader title="Buat Pesanan" subtitle="Isi detail barang" backHref="/" />
      <StepProgress current={1} />

      <FlowContent>
        <section className="panel border border-line/70 p-4">
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-full bg-brand-soft text-brand-deep">
              <Package className="size-3.5" />
            </span>
            <h2 className="text-[13px] font-bold">Detail Barang</h2>
          </div>

          <div className="mt-4">
            <span className={labelClass}>
              Jenis Barang <span className="text-danger">*</span>
            </span>
            <div className="grid grid-cols-2 gap-2">
              {services.map((service) => {
                const item = SERVICE_META[service];
                const active = draft.service === service;
                return (
                  <button
                    key={service}
                    type="button"
                    onClick={() => updateDraft({ service })}
                    aria-pressed={active}
                    className={cn(
                      "relative flex flex-col items-center gap-1 rounded-[13px] border p-2.5 transition-all",
                      active
                        ? "border-brand bg-brand-mist ring-2 ring-brand/15"
                        : "border-line-strong bg-white",
                    )}
                  >
                    <ServiceIcon service={service} size="sm" />
                    <b className="mt-0.5 text-[10.5px] font-bold">{item.label}</b>
                    <span className="text-[8.5px] text-ink-muted">{item.temperature}</span>
                    {active ? (
                      <span className="absolute top-1.5 right-1.5 size-3.5 rounded-full bg-brand ring-2 ring-white" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4">
            <span className={labelClass}>
              Deskripsi Barang <span className="text-danger">*</span>
            </span>
            <textarea
              value={draft.description}
              onChange={(event) => updateDraft({ description: event.target.value })}
              maxLength={200}
              rows={3}
              placeholder="Contoh: Frozen nugget, sosis, kentang."
              className={textareaClass}
            />
            <div className="mt-1 flex justify-between">
              <span className={helperClass}>Sebutkan jenis dan isi kemasan.</span>
              <span className="text-[9px] text-ink-muted">{draft.description.length}/200</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div>
              <span className={labelClass}>
                Berat <span className="text-danger">*</span>
              </span>
              <div className="relative">
                <input
                  type="number"
                  inputMode="decimal"
                  min={MINIMUM_WEIGHT_KG}
                  step={0.5}
                  value={draft.weightKg}
                  onChange={(event) =>
                    updateDraft({
                      weightKg: event.target.value === "" ? "" : Number(event.target.value),
                    })
                  }
                  placeholder="10"
                  className={cn(inputClass, "pr-11")}
                />
                <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[11px] font-bold text-ink-muted">
                  kg
                </span>
              </div>
              <p className={cn(helperClass, "mt-1")}>
                Minimum order {MINIMUM_WEIGHT_KG} kg.
              </p>
            </div>
            <div>
              <span className={labelClass}>
                Jumlah Kemasan <span className="text-danger">*</span>
              </span>
              <div className="flex gap-1.5">
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  value={draft.packageCount}
                  onChange={(event) =>
                    updateDraft({
                      packageCount:
                        event.target.value === "" ? "" : Number(event.target.value),
                    })
                  }
                  placeholder="5"
                  className={cn(inputClass, "min-w-0 flex-1 px-3")}
                />
                <div className="relative w-[86px] shrink-0">
                  <select
                    value={draft.packageUnit}
                    onChange={(event) => updateDraft({ packageUnit: event.target.value })}
                    aria-label="Satuan kemasan"
                    className={cn(selectClass, "px-2.5 text-[11px]")}
                  >
                    {PACKAGE_UNITS.map((unit) => (
                      <option key={unit} value={unit}>
                        {unit}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-2 size-3.5 -translate-y-1/2 text-ink-muted" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <span className={labelClass}>Catatan Khusus (Opsional)</span>
            <textarea
              value={draft.notes}
              onChange={(event) => updateDraft({ notes: event.target.value })}
              maxLength={200}
              rows={2}
              placeholder="Contoh: simpan di suhu -18°C, fragile, jangan dibalik."
              className={textareaClass}
            />
            <div className="mt-1 flex justify-between">
              <span className={helperClass}>Bantu kurir menangani barang Anda.</span>
              <span className="text-[9px] text-ink-muted">{draft.notes.length}/200</span>
            </div>
          </div>
        </section>

        <section className="mt-3 flex items-start gap-2.5 rounded-[14px] border border-[#d6e4ff] bg-[#f1f6ff] p-3.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-brand-deep">
            <TempIcon className="size-3.5" />
          </span>
          <div className="text-[10px] leading-relaxed text-[#526a8a]">
            <b className="font-semibold text-[#102a56]">
              {meta ? `Penanganan ${meta.label}` : "Penanganan barang"}
            </b>
            <br />
            {meta
              ? `${meta.description}. Suhu target ${meta.temperature}. Kurir akan memeriksa suhu saat jemput dan antar.`
              : "Pilih jenis barang agar kami menyiapkan kemasan dan penanganan yang tepat."}
          </div>
        </section>
      </FlowContent>

      <StickyCta hint="Langkah 1 dari 4">
        <CtaButton type="button" onClick={handleNext} disabled={!valid}>
          Lanjut ke Alamat
        </CtaButton>
      </StickyCta>
    </>
  );
}
