export type ServiceType = "Frozen" | "Chilled";

export type OrderStatus =
  | "Menunggu"
  | "Divalidasi"
  | "Pickup"
  | "Pengantaran"
  | "Selesai"
  | "Bermasalah"
  | "Dibatalkan";

export type PaymentMethod = "Transfer" | "QRIS" | "COD";

export type TimelineState = "done" | "active" | "pending" | "issue";

export interface Address {
  id: string;
  label: string;
  name: string;
  phone: string;
  detail: string;
  area: string;
  city: string;
}

export interface Destination {
  area: string;
  distanceKm: number;
}

export interface TimelineStep {
  key: string;
  title: string;
  description: string;
  time?: string;
  state: TimelineState;
}

export interface Driver {
  name: string;
  vehicle: string;
  plate: string;
  coldChain: boolean;
  rating: number;
  phone: string;
}

export interface Quote {
  distanceKm: number;
  weightKg: number;
  pricePerKg: number;
  weightCharge: number;
  shippingFee: number;
  minimumCharge: number;
  minimumApplied: boolean;
  coldChainFee: number;
  coldChainIncluded: boolean;
  promoCode?: string;
  discount: number;
  total: number;
}

export interface OrderDraft {
  service: ServiceType | "";
  description: string;
  weightKg: number | "";
  packageCount: number | "";
  packageUnit: string;
  notes: string;
  pickup: Address;
  dropoff: Address;
  scheduleDate: string;
  scheduleWindow: string;
  promoCode?: string;
}

export interface CustomerOrder {
  id: string;
  service: ServiceType;
  description: string;
  weightKg: number;
  packageCount: number;
  packageUnit: string;
  notes?: string;
  pickup: Address;
  dropoff: Address;
  scheduleLabel: string;
  scheduleWindow: string;
  distanceKm: number;
  quote: Quote;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  createdAt: string;
  createdLabel: string;
  timeline: TimelineStep[];
  driver?: Driver;
  issue?: string;
  rating?: number;
  complaint?: boolean;
}
