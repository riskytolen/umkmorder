"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, ChevronDown, Pencil } from "lucide-react";
import { toast } from "sonner";
import { MobileHeader } from "../headers";
import { StepProgress } from "../step-progress";
import { CtaButton, FlowContent, StickyCta } from "../cta";
import { AddressCard } from "../address-card";
import { AddressDialog } from "./address-dialog";
import { RouteMap } from "../route-map";
import { selectClass } from "../form-styles";
import {
  CUTOFF_LABEL,
  DESTINATIONS,
  SCHEDULE_OPTIONS,
  TIME_WINDOWS,
  distanceForArea,
} from "@/lib/customer/data";
import { useAfterCutoff } from "@/lib/customer/cutoff";
import { MAX_DISTANCE_KM } from "@/lib/customer/tariff";
import { useOrder } from "@/providers/order-provider";
import { cn } from "@/lib/utils";

type EditTarget = "pickup" | "dropoff" | null;

export function AddressView() {
  const router = useRouter();
  const { draft, updateDraft } = useOrder();
  const [editing, setEditing] = useState<EditTarget>(null);
  const afterCutoff = useAfterCutoff();
  const effectiveScheduleDate =
    afterCutoff && draft.scheduleDate === "Hari ini (SDD)"
      ? "Besok pagi"
      : draft.scheduleDate;
  const scheduleDayLabel =
    effectiveScheduleDate === "Hari ini (SDD)"
      ? "hari ini"
      : effectiveScheduleDate === "Besok pagi" || effectiveScheduleDate === "Besok sore"
        ? "besok"
        : "sesuai tanggal";

  const distanceKm = distanceForArea(draft.dropoff.area);
  const valid =
    draft.pickup.detail.trim().length > 4 &&
    draft.pickup.name.trim().length > 1 &&
    draft.dropoff.detail.trim().length > 4 &&
    draft.dropoff.name.trim().length > 1;

  function handleNext() {
    if (!valid) {
      toast.error("Lengkapi alamat jemput dan antar");
      return;
    }
    if (effectiveScheduleDate !== draft.scheduleDate) {
      updateDraft({ scheduleDate: effectiveScheduleDate });
    }
    router.push("/pesan/tarif");
  }

  return (
    <>
      <MobileHeader
        title="Buat Pesanan"
        subtitle="Tentukan jemput & antar"
        backHref="/pesan/barang"
      />
      <StepProgress current={2} />

      <FlowContent>
        <div className="relative">
          <AddressCard
            title="Alamat Jemput (Pick Up)"
            address={draft.pickup}
            tone="pickup"
            onEdit={() => setEditing("pickup")}
          />
          <div className="relative z-10 mx-auto -my-1 h-3 w-[2px] border-l-2 border-dotted border-line-strong" />
          <AddressCard
            title="Alamat Antar (Drop Off)"
            address={draft.dropoff}
            tone="dropoff"
            onEdit={() => setEditing("dropoff")}
          />
        </div>

        <div className="mt-3">
          <RouteMap distanceKm={distanceKm} />
          <div className="mt-1.5 flex items-center justify-between px-1">
            <span className="text-[9px] text-ink-muted">
              Estimasi jarak berdasarkan area tujuan
            </span>
            <span className="text-[9px] font-semibold text-brand-deep">
              {distanceKm.toLocaleString("id-ID", { maximumFractionDigits: 1 })} km
            </span>
          </div>
        </div>

        <section className="panel mt-3 border border-line/70 p-4">
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-full bg-brand-soft text-brand-deep">
              <CalendarDays className="size-3.5" />
            </span>
            <h2 className="text-[13px] font-bold">Jadwal Pengambilan</h2>
          </div>

          <div className="relative mt-3">
            <select
              value={effectiveScheduleDate}
              onChange={(event) => updateDraft({ scheduleDate: event.target.value })}
              aria-label="Tanggal pengambilan"
              className={selectClass}
            >
              {SCHEDULE_OPTIONS.map((option) => (
                <option
                  key={option}
                  value={option}
                  disabled={afterCutoff && option === "Hari ini (SDD)"}
                >
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-ink-muted" />
          </div>

          <p className="mt-3 mb-1.5 text-[10.5px] font-semibold text-ink-soft">
            Jendela waktu pickup
          </p>
          <div className="grid grid-cols-2 gap-2">
            {TIME_WINDOWS.map((window) => (
              <button
                key={window}
                type="button"
                onClick={() => updateDraft({ scheduleWindow: window })}
                className={cn(
                  "h-9 rounded-[10px] border text-[10.5px] font-semibold transition-colors",
                  draft.scheduleWindow === window
                    ? "border-brand bg-brand-mist text-brand-dark"
                    : "border-line-strong bg-white text-ink-soft",
                )}
              >
                {window}
              </button>
            ))}
          </div>

          <p className="mt-2.5 flex items-start gap-1.5 text-[9.5px] leading-snug text-ink-muted">
            <Pencil className="mt-0.5 size-2.5 shrink-0" />
            {afterCutoff && effectiveScheduleDate === "Besok pagi"
              ? `Cutoff ${CUTOFF_LABEL} sudah lewat. Pengambilan dijadwalkan besok.`
              : `Estimasi pengambilan ${scheduleDayLabel} pukul ${draft.scheduleWindow.slice(0, 5)} WIB. Order setelah ${CUTOFF_LABEL} dijadwalkan besok.`}
          </p>
        </section>

        <div className="mt-3 flex items-center justify-center gap-1 text-[9px] text-ink-muted">
          Tersedia {DESTINATIONS.length} area layanan · radius maksimal {MAX_DISTANCE_KM} km
        </div>
      </FlowContent>

      <StickyCta hint="Langkah 2 dari 4">
        <CtaButton type="button" onClick={handleNext} disabled={!valid}>
          Lanjut ke Ringkasan Tarif
        </CtaButton>
      </StickyCta>

      <AddressDialog
        open={editing !== null}
        kind={editing ?? "pickup"}
        onClose={() => setEditing(null)}
      />
    </>
  );
}
