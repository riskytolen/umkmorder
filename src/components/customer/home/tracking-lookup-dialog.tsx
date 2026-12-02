"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, Truck } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { inputClass } from "@/components/customer/form-styles";
import type { CustomerOrder } from "@/lib/customer/types";

function normalizeOrderId(value: string) {
  const compact = value.trim().toUpperCase().replace(/\s+/g, "").replace(/^#/, "");
  const match = compact.match(/^(?:JMS-?)?(\d+)$/);
  return match ? `JMS-${match[1]}` : compact;
}

export function TrackingLookupDialog({
  open,
  onOpenChange,
  orders,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orders: CustomerOrder[];
}) {
  const router = useRouter();
  const [orderId, setOrderId] = useState("");
  const [error, setError] = useState("");

  function openOrder(id: string) {
    setError("");
    onOpenChange(false);
    router.push(`/pesanan/${id}`);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = normalizeOrderId(orderId);
    const order = orders.find((item) => item.id.toUpperCase() === normalized);

    if (!order) {
      setError("Nomor pesanan tidak ditemukan. Periksa kembali nomor yang dimasukkan.");
      toast.error("Pesanan tidak ditemukan");
      return;
    }

    openOrder(order.id);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        onOpenChange(nextOpen);
        if (!nextOpen) setError("");
      }}
    >
      <DialogContent
        initialFocus={() => document.getElementById("tracking-order-id")}
        className="gap-0 overflow-hidden p-0 sm:max-w-[420px]"
      >
        <DialogHeader className="border-b border-line px-4 py-4">
          <div className="mb-1 grid size-10 place-items-center rounded-[12px] bg-brand-soft text-brand-deep">
            <Search className="size-[18px]" strokeWidth={2} />
          </div>
          <DialogTitle className="text-[15px] font-bold">Lacak nomor pesanan</DialogTitle>
          <DialogDescription className="text-[10.5px] leading-relaxed text-ink-muted">
            Masukkan nomor pesanan JAMS untuk melihat posisi dan progres pengiriman.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="p-4">
          <label htmlFor="tracking-order-id" className="field-label">
            Nomor pesanan
          </label>
          <div className="relative">
            <Truck
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink-muted"
              strokeWidth={1.9}
            />
            <input
              id="tracking-order-id"
              value={orderId}
              onChange={(event) => {
                setOrderId(event.target.value);
                if (error) setError("");
              }}
              placeholder="Contoh: JMS-24568"
              autoComplete="off"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "tracking-order-error" : undefined}
              className={`${inputClass} pl-10 uppercase`}
            />
          </div>
          {error ? (
            <p id="tracking-order-error" className="mt-1.5 text-[10px] leading-relaxed text-danger">
              {error}
            </p>
          ) : null}

          {orders.length ? (
            <div className="mt-3">
              <span className="text-[9.5px] font-semibold text-ink-muted">Pesanan terbaru</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {orders.slice(0, 3).map((order) => (
                  <button
                    key={order.id}
                    type="button"
                    onClick={() => openOrder(order.id)}
                    className="rounded-full border border-line-strong bg-[#f7f9fd] px-2.5 py-1.5 text-[9.5px] font-semibold text-ink-soft transition-colors active:bg-brand-soft"
                  >
                    {order.id}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <button
            type="submit"
            className="cta-shadow brand-gradient mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-[12px] text-[11.5px] font-bold text-white transition-transform active:scale-[0.99]"
          >
            Lacak Sekarang <Search className="size-4" strokeWidth={2.1} />
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
