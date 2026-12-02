import {
  CircleCheck,
  CircleX,
  Clock3,
  Snowflake,
  Thermometer,
  TriangleAlert,
  Truck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { orderStatusClass, orderStatusLabel } from "@/lib/customer/status";
import type { OrderStatus, ServiceType } from "@/lib/customer/types";

const statusIcon: Record<OrderStatus, typeof Clock3> = {
  Menunggu: Clock3,
  Divalidasi: CircleCheck,
  Pickup: Truck,
  Pengantaran: Truck,
  Selesai: CircleCheck,
  Bermasalah: TriangleAlert,
  Dibatalkan: CircleX,
};

export function StatusPill({
  status,
  withIcon = false,
  className,
}: {
  status: OrderStatus;
  withIcon?: boolean;
  className?: string;
}) {
  const Icon = statusIcon[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-[5px] text-[9.5px] leading-none font-semibold whitespace-nowrap",
        orderStatusClass[status],
        className,
      )}
    >
      {withIcon ? <Icon className="size-2.5" strokeWidth={2.4} /> : null}
      {orderStatusLabel[status]}
    </span>
  );
}

export function StatusIcon({ status, className }: { status: OrderStatus; className?: string }) {
  const Icon = statusIcon[status];
  return <Icon className={className} strokeWidth={1.7} />;
}

const serviceTone: Record<ServiceType, { tile: string; icon: string }> = {
  Frozen: { tile: "bg-brand-soft", icon: "text-brand-deep" },
  Chilled: { tile: "bg-info-soft", icon: "text-info" },
};

export function ServiceIcon({
  service,
  className,
  size = "md",
}: {
  service: ServiceType;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const Icon = service === "Frozen" ? Snowflake : Thermometer;
  const box =
    size === "sm" ? "size-9 rounded-[10px]" : size === "lg" ? "size-14 rounded-[16px]" : "size-11 rounded-[13px]";
  const icon = size === "sm" ? "size-4" : size === "lg" ? "size-6" : "size-5";
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center",
        box,
        serviceTone[service].tile,
        serviceTone[service].icon,
        className,
      )}
    >
      <Icon className={icon} strokeWidth={1.8} />
    </span>
  );
}
