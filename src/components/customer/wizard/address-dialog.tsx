"use client";

import { ChevronDown } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DESTINATIONS } from "@/lib/customer/data";
import { inputClass, labelClass, selectClass } from "../form-styles";
import { useOrder } from "@/providers/order-provider";
import { cn } from "@/lib/utils";

export function AddressDialog({
  open,
  kind,
  onClose,
}: {
  open: boolean;
  kind: "pickup" | "dropoff";
  onClose: () => void;
}) {
  const { draft, updatePickup, updateDropoff } = useOrder();
  const address = kind === "pickup" ? draft.pickup : draft.dropoff;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-h-[88dvh] gap-0 overflow-y-auto p-0 sm:max-w-[440px]">
        <form
          key={`${kind}-${address.id}`}
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const patch = {
              label: String(data.get("label") ?? "").trim() || address.label,
              name: String(data.get("name") ?? "").trim(),
              phone: String(data.get("phone") ?? "").trim(),
              detail: String(data.get("detail") ?? "").trim(),
              area: String(data.get("area") ?? address.area).trim(),
              city: String(data.get("city") ?? address.city).trim(),
            };
            if (!patch.name || !patch.detail) {
              toast.error("Nama dan alamat wajib diisi");
              return;
            }
            if (kind === "pickup") {
              updatePickup(patch);
            } else {
              updateDropoff(patch);
            }
            toast.success(
              kind === "pickup" ? "Alamat jemput diperbarui" : "Alamat antar diperbarui",
            );
            onClose();
          }}
        >
          <DialogHeader className="border-b border-line px-4 py-3.5">
            <DialogTitle className="text-[14px]">
              {kind === "pickup" ? "Ubah alamat jemput" : "Ubah alamat antar"}
            </DialogTitle>
            <DialogDescription className="text-[10.5px] text-ink-muted">
              Pastikan alamat dan nomor telepon penerima sudah benar.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-3 px-4 py-4">
            <div>
              <span className={labelClass}>Label alamat</span>
              <input
                name="label"
                defaultValue={address.label}
                className={inputClass}
                placeholder="Contoh: Dapur UMKM Berkah"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <span className={labelClass}>Nama kontak</span>
                <input
                  name="name"
                  defaultValue={address.name}
                  className={inputClass}
                  placeholder="Nama"
                  required
                />
              </div>
              <div>
                <span className={labelClass}>No. telepon</span>
                <input
                  name="phone"
                  defaultValue={address.phone}
                  className={inputClass}
                  placeholder="08xx"
                  inputMode="tel"
                />
              </div>
            </div>
            <div>
              <span className={labelClass}>Alamat lengkap</span>
              <textarea
                name="detail"
                defaultValue={address.detail}
                rows={2}
                className="w-full resize-none rounded-[12px] border border-line-strong bg-white px-3.5 py-2.5 text-[12.5px] leading-relaxed outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"
                placeholder="Jalan, nomor, patokan"
                required
              />
            </div>

            {kind === "dropoff" ? (
              <div>
                <span className={labelClass}>Area tujuan</span>
                <div className="relative">
                  <select
                    name="area"
                    defaultValue={address.area}
                    className={selectClass}
                    aria-label="Area tujuan"
                  >
                    {DESTINATIONS.map((destination) => (
                      <option key={destination.area} value={destination.area}>
                        {destination.area} · ± {destination.distanceKm} km
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-ink-muted" />
                </div>
              </div>
            ) : (
              <div>
                <span className={labelClass}>Kota / kode pos</span>
                <input
                  name="city"
                  defaultValue={address.city}
                  className={inputClass}
                  placeholder="Depok, Jawa Barat 16412"
                />
              </div>
            )}
          </div>

          <DialogFooter className="flex-row justify-end gap-2 border-t border-line px-4 py-3">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-[11px] border border-line-strong bg-white px-4 text-[11.5px] font-semibold text-ink-soft"
            >
              Batal
            </button>
            <button
              type="submit"
              className={cn(
                "brand-gradient h-10 rounded-[11px] px-4 text-[11.5px] font-bold text-white",
              )}
            >
              Simpan alamat
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
