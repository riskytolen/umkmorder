import { SEED_ORDERS } from "./data";
import type { CustomerOrder, ServiceType } from "./types";

const STORAGE_KEY = "jams.customer.orders.v1";

let cache: CustomerOrder[] | null = null;
const listeners = new Set<() => void>();

function isOrder(value: unknown): value is CustomerOrder {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.status === "string" &&
    typeof record.service === "string" &&
    typeof record.weightKg === "number" &&
    Array.isArray(record.timeline) &&
    typeof record.quote === "object"
  );
}

function normalizeService(value: string): ServiceType {
  return value === "Frozen" ? "Frozen" : "Chilled";
}

function normalizeOrder(order: CustomerOrder): CustomerOrder {
  const service = normalizeService(order.service);
  return service === order.service ? order : { ...order, service };
}

function readOrders(): CustomerOrder[] {
  if (typeof window === "undefined") return SEED_ORDERS;
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.every(isOrder)) {
        cache = parsed.map(normalizeOrder);
        return cache;
      }
    }
  } catch {
    // Data rusak atau localStorage diblokir: kembali ke data demo.
  }
  cache = SEED_ORDERS;
  return cache;
}

export function getOrdersSnapshot() {
  return readOrders();
}

export function getOrdersServerSnapshot() {
  return SEED_ORDERS;
}

export function subscribeOrders(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function emit() {
  listeners.forEach((listener) => listener());
}

export function writeOrders(next: CustomerOrder[]) {
  cache = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Penyimpanan penuh atau mode privat: sesi tetap berjalan in-memory.
  }
  emit();
}

export function resetOrders() {
  cache = SEED_ORDERS;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // abaikan
  }
  emit();
}
