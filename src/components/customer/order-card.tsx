import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ServiceIcon, StatusPill } from "./badges";
import { weightLabel } from "@/lib/customer/format";
import type { CustomerOrder } from "@/lib/customer/types";

export function OrderCard({ order }: { order: CustomerOrder }) {
  return (
    <Link
      href={`/pesanan/${order.id}`}
      className="card-shadow flex items-center gap-3 rounded-[16px] border border-line/70 bg-white p-3.5 transition-transform active:scale-[0.995]"
    >
      <ServiceIcon service={order.service} size="sm" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <b className="text-[12px] font-bold tracking-[-0.1px]">#{order.id}</b>
          <StatusPill status={order.status} />
        </div>
        <p className="mt-1 truncate text-[11px] text-ink-soft">
          {order.service} · {weightLabel(order.weightKg)} · {order.packageCount}{" "}
          {order.packageUnit}
        </p>
        <span className="mt-0.5 block text-[9.5px] text-ink-muted">
          {order.createdLabel} · {order.dropoff.label}
        </span>
      </div>
      <ChevronRight className="size-4 shrink-0 text-[#697773]" />
    </Link>
  );
}
