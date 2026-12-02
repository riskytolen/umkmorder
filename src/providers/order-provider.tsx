"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import {
  DROPOFF_ADDRESSES,
  PICKUP_ADDRESSES,
  buildTimeline,
  distanceForArea,
} from "@/lib/customer/data";
import { clockShort, isoNow } from "@/lib/customer/format";
import { isAfterCutoff } from "@/lib/customer/cutoff";
import {
  getOrdersServerSnapshot,
  getOrdersSnapshot,
  subscribeOrders,
  writeOrders,
} from "@/lib/customer/order-store";
import {
  MAX_DISTANCE_KM,
  MINIMUM_WEIGHT_KG,
  calculateQuote,
} from "@/lib/customer/tariff";
import type {
  Address,
  CustomerOrder,
  OrderDraft,
  PaymentMethod,
} from "@/lib/customer/types";

function createEmptyDraft(): OrderDraft {
  return {
    service: "",
    description: "",
    weightKg: "",
    packageCount: 1,
    packageUnit: "dus",
    notes: "",
    pickup: PICKUP_ADDRESSES[0],
    dropoff: DROPOFF_ADDRESSES[1],
    scheduleDate: "Hari ini (SDD)",
    scheduleWindow: "15.00 – 17.00",
  };
}

function nextOrderId(orders: CustomerOrder[]) {
  const highest = orders.reduce((max, order) => {
    const value = Number(order.id.replace("JMS-", ""));
    return Number.isFinite(value) ? Math.max(max, value) : max;
  }, 24568);
  return `JMS-${highest + 1}`;
}

interface OrderContextValue {
  orders: CustomerOrder[];
  draft: OrderDraft;
  updateDraft: (patch: Partial<OrderDraft>) => void;
  updatePickup: (patch: Partial<Address>) => void;
  updateDropoff: (patch: Partial<Address>) => void;
  resetDraft: () => void;
  createOrder: (paymentMethod: PaymentMethod) => CustomerOrder | null;
  rateOrder: (id: string, rating: number) => void;
  complainOrder: (id: string) => void;
  getOrder: (id: string) => CustomerOrder | undefined;
}

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const orders = useSyncExternalStore(
    subscribeOrders,
    getOrdersSnapshot,
    getOrdersServerSnapshot,
  );
  const [draft, setDraft] = useState<OrderDraft>(createEmptyDraft);

  const updateDraft = useCallback((patch: Partial<OrderDraft>) => {
    setDraft((current) => ({ ...current, ...patch }));
  }, []);

  const updatePickup = useCallback((patch: Partial<Address>) => {
    setDraft((current) => ({
      ...current,
      pickup: { ...current.pickup, ...patch },
    }));
  }, []);

  const updateDropoff = useCallback((patch: Partial<Address>) => {
    setDraft((current) => ({
      ...current,
      dropoff: { ...current.dropoff, ...patch },
    }));
  }, []);

  const resetDraft = useCallback(() => {
    setDraft(createEmptyDraft());
  }, []);

  const createOrder = useCallback(
    (paymentMethod: PaymentMethod) => {
      const weightKg = Number(draft.weightKg);
      if (!draft.service || !weightKg || weightKg <= 0) {
        toast.error("Data pesanan belum lengkap");
        return null;
      }
      if (weightKg < MINIMUM_WEIGHT_KG) {
        toast.error(`Minimum order ${MINIMUM_WEIGHT_KG} kg`);
        return null;
      }

      const current = getOrdersSnapshot();
      const distanceKm = distanceForArea(draft.dropoff.area);
      if (distanceKm > MAX_DISTANCE_KM) {
        toast.error("Di luar jangkauan", {
          description: `Maksimal ${MAX_DISTANCE_KM} km dari titik jemput.`,
        });
        return null;
      }
      const quote = calculateQuote({
        weightKg,
        service: draft.service,
        distanceKm,
        promoCode: draft.promoCode,
      });
      const now = isoNow();
      const time = clockShort();
      const scheduleDate =
        draft.scheduleDate === "Hari ini (SDD)" && isAfterCutoff()
          ? "Besok pagi"
          : draft.scheduleDate;
      const order: CustomerOrder = {
        id: nextOrderId(current),
        service: draft.service,
        description: draft.description || "Paket UMKM",
        weightKg,
        packageCount: Number(draft.packageCount) || 1,
        packageUnit: draft.packageUnit,
        notes: draft.notes || undefined,
        pickup: draft.pickup,
        dropoff: draft.dropoff,
        scheduleLabel: scheduleDate,
        scheduleWindow: draft.scheduleWindow,
        distanceKm,
        quote,
        paymentMethod,
        status: "Menunggu",
        createdAt: now,
        createdLabel: `Hari ini, ${clockShort()}`,
        timeline: buildTimeline("Menunggu", { validasi: time }),
      };

      writeOrders([order, ...current]);
      setDraft(createEmptyDraft());
      toast.success("Pesanan berhasil dibuat", {
        description: `${order.id} · ${order.dropoff.label}`,
      });
      return order;
    },
    [draft],
  );

  const rateOrder = useCallback((id: string, rating: number) => {
    writeOrders(
      getOrdersSnapshot().map((order) =>
        order.id === id ? { ...order, rating } : order,
      ),
    );
    toast.success("Terima kasih atas penilaian Anda");
  }, []);

  const complainOrder = useCallback((id: string) => {
    writeOrders(
      getOrdersSnapshot().map((order) =>
        order.id === id ? { ...order, complaint: true } : order,
      ),
    );
  }, []);

  const getOrder = useCallback(
    (id: string) => orders.find((order) => order.id === id),
    [orders],
  );

  const value = useMemo<OrderContextValue>(
    () => ({
      orders,
      draft,
      updateDraft,
      updatePickup,
      updateDropoff,
      resetDraft,
      createOrder,
      rateOrder,
      complainOrder,
      getOrder,
    }),
    [
      orders,
      draft,
      updateDraft,
      updatePickup,
      updateDropoff,
      resetDraft,
      createOrder,
      rateOrder,
      complainOrder,
      getOrder,
    ],
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrder harus dipakai di dalam OrderProvider");
  }
  return context;
}
