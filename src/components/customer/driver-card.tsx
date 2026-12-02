import { MessageCircle, Phone, Snowflake, Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Driver } from "@/lib/customer/types";

function waNumber(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
}

export function DriverCard({ driver, orderId }: { driver: Driver; orderId: string }) {
  const message = encodeURIComponent(
    `Halo ${driver.name}, saya ingin menanyakan pesanan ${orderId} (JAMS Logistics).`,
  );

  return (
    <section className="panel border border-line/70 p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-[12.5px] font-bold">Kurir Anda</h2>
        {driver.coldChain ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2 py-1 text-[9px] font-semibold text-brand-dark">
            <Snowflake className="size-2.5" /> Cold chain
          </span>
        ) : null}
      </div>

      <div className="mt-3 flex items-center gap-3">
        <Avatar className="size-12 border-2 border-white shadow-[0_4px_12px_-6px_rgba(16,34,63,0.4)]">
          <AvatarFallback className="brand-gradient text-[13px] font-bold text-white">
            {driver.name
              .split(" ")
              .slice(0, 2)
              .map((part) => part[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <b className="block truncate text-[12.5px] font-bold">{driver.name}</b>
          <p className="mt-0.5 truncate text-[10px] text-ink-muted">{driver.vehicle}</p>
          <div className="mt-1 flex items-center gap-2">
            <span className="rounded-md bg-[#f2f5fb] px-1.5 py-0.5 text-[9px] font-semibold text-ink-soft">
              {driver.plate}
            </span>
            <span className="inline-flex items-center gap-0.5 text-[9.5px] font-semibold text-[#b1812a]">
              <Star className="size-2.5 fill-[#f5a524] text-[#f5a524]" /> {driver.rating}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <a
          href={`https://wa.me/${waNumber(driver.phone)}?text=${message}`}
          target="_blank"
          rel="noreferrer"
          className="flex h-10 items-center justify-center gap-1.5 rounded-[11px] border border-brand/25 bg-brand-soft text-[11px] font-bold text-brand-dark active:scale-[0.99]"
        >
          <MessageCircle className="size-3.5" /> Chat
        </a>
        <a
          href={`tel:+${waNumber(driver.phone)}`}
          className="brand-gradient cta-shadow flex h-10 items-center justify-center gap-1.5 rounded-[11px] text-[11px] font-bold text-white active:scale-[0.99]"
        >
          <Phone className="size-3.5" /> Telepon
        </a>
      </div>
    </section>
  );
}

export function DriverPending() {
  return (
    <section className="rounded-[16px] border border-dashed border-line-strong bg-white/60 p-4">
      <h2 className="text-[12.5px] font-bold">Kurir belum ditugaskan</h2>
      <p className="mt-1 text-[10.5px] leading-relaxed text-ink-muted">
        Kurir dan kendaraan akan muncul di sini setelah pesanan divalidasi oleh tim JAMS.
      </p>
    </section>
  );
}
