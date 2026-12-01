import { MapPin, Pencil, Phone, UserRound } from "lucide-react";
import type { Address } from "@/lib/customer/types";

export function AddressCard({
  title,
  address,
  onEdit,
  tone = "pickup",
}: {
  title: string;
  address: Address;
  onEdit?: () => void;
  tone?: "pickup" | "dropoff";
}) {
  return (
    <section className="panel border border-line/70 p-3.5">
      <div className="flex items-start gap-2.5">
        <span
          className={
            tone === "pickup"
              ? "grid size-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand-deep"
              : "grid size-8 shrink-0 place-items-center rounded-full bg-info-soft text-info"
          }
        >
          <MapPin className="size-4" strokeWidth={1.9} />
        </span>
        <div className="min-w-0 flex-1">
          <span className="text-[9px] font-semibold tracking-[0.7px] text-ink-muted uppercase">
            {title}
          </span>
          <b className="mt-0.5 block truncate text-[12.5px] font-bold">{address.label}</b>
          <p className="mt-0.5 text-[10.5px] leading-snug text-ink-muted">
            {address.detail}, {address.city}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[9.5px] text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <UserRound className="size-2.5" /> {address.name}
            </span>
            <span className="inline-flex items-center gap-1">
              <Phone className="size-2.5" /> {address.phone}
            </span>
          </div>
        </div>
        {onEdit ? (
          <button
            type="button"
            onClick={onEdit}
            aria-label={`Ubah ${title.toLowerCase()}`}
            className="grid size-8 shrink-0 place-items-center rounded-full border border-line bg-white text-ink-muted active:bg-brand-soft"
          >
            <Pencil className="size-3.5" />
          </button>
        ) : null}
      </div>
    </section>
  );
}
