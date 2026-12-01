import { calculateQuote } from "./tariff";
import type {
  Address,
  CustomerOrder,
  Destination,
  Driver,
  OrderStatus,
  ServiceType,
  TimelineState,
  TimelineStep,
} from "./types";

export const CUSTOMER = {
  name: "Rina Kartika",
  initials: "RK",
  business: "Dapur UMKM Berkah",
  phone: "0812-3456-7890",
  email: "rina@dapurberkah.id",
  category: "Frozen & chilled food",
  joined: "Februari 2026",
  address: "Jl. Melati No. 12, Sukmajaya, Depok",
};

export const CUSTOMER_STATS = {
  totalOrders: 18,
  completedOrders: 15,
};

export const PICKUP_ADDRESSES: Address[] = [
  {
    id: "pickup-dapur",
    label: "Dapur UMKM Berkah",
    name: "Bu Rina",
    phone: "0812-3456-7890",
    detail: "Jl. Melati No. 12, Sukmajaya",
    area: "Sukmajaya, Depok",
    city: "Depok, Jawa Barat 16412",
  },
  {
    id: "pickup-gudang",
    label: "Gudang Frozen",
    name: "Pak Andi",
    phone: "0813-9876-5432",
    detail: "Jl. Raya Margonda No. 88, Beji",
    area: "Beji, Depok",
    city: "Depok, Jawa Barat 16421",
  },
];

export const DROPOFF_ADDRESSES: Address[] = [
  {
    id: "dropoff-toko",
    label: "Toko Sejahtera Frozen",
    name: "Pak Andi",
    phone: "0813-9876-5432",
    detail: "Jl. Raya Margonda No. 88, Beji",
    area: "Beji, Depok",
    city: "Depok, Jawa Barat 16421",
  },
  {
    id: "dropoff-katering",
    label: "Katering Sehat",
    name: "Bu Wulan",
    phone: "0812-8877-6655",
    detail: "Jl. Tebet Barat Dalam No. 5",
    area: "Tebet, Jakarta Selatan",
    city: "Jakarta Selatan 12810",
  },
];

export const DESTINATIONS: Destination[] = [
  { area: "Beji, Depok", distanceKm: 4.8 },
  { area: "Margonda, Depok", distanceKm: 5.2 },
  { area: "Sukmajaya, Depok", distanceKm: 6.4 },
  { area: "Tebet, Jakarta Selatan", distanceKm: 12.4 },
  { area: "Kemang, Jakarta Selatan", distanceKm: 14.1 },
  { area: "Cibubur, Jakarta Timur", distanceKm: 16.8 },
  { area: "Bekasi Barat", distanceKm: 19.7 },
  { area: "Ciputat, Tangerang", distanceKm: 21.4 },
];

export function distanceForArea(area: string) {
  return DESTINATIONS.find((item) => item.area === area)?.distanceKm ?? 12.4;
}

export const SCHEDULE_OPTIONS = [
  "Hari ini (SDD)",
  "Besok pagi",
  "Besok sore",
  "Pilih tanggal lain",
];

export const TIME_WINDOWS = [
  "10.00 – 12.00",
  "13.00 – 15.00",
  "15.00 – 17.00",
  "17.00 – 19.00",
];

export const PACKAGE_UNITS = ["dus", "box", "pack", "karung"];

export const CUTOFF_HOUR = 11;
export const CUTOFF_MINUTE = 30;
export const CUTOFF_LABEL = `${String(CUTOFF_HOUR).padStart(2, "0")}.${String(CUTOFF_MINUTE).padStart(2, "0")} WIB`;

export const SERVICE_META: Record<
  ServiceType,
  { label: string; temperature: string; description: string; icon: "snow" | "thermometer" }
> = {
  Frozen: {
    label: "Frozen",
    temperature: "≤ -18°C",
    description: "Box pendingin & es kering",
    icon: "snow",
  },
  Chilled: {
    label: "Chilled",
    temperature: "0 – 4°C",
    description: "Ice gel & box berinsulasi",
    icon: "thermometer",
  },
};

export const DRIVER: Driver = {
  name: "Budi Santoso",
  vehicle: "Mobil Box Pendingin",
  plate: "B 9123 JMS",
  coldChain: true,
  rating: 4.9,
  phone: "0812-9000-1122",
};

const BASE_STEPS: Array<Omit<TimelineStep, "state" | "time">> = [
  {
    key: "validasi",
    title: "Menunggu Validasi",
    description: "Pesanan diterima, menunggu pengecekan.",
  },
  {
    key: "jadwal",
    title: "Dijadwalkan",
    description: "Pengambilan dijadwalkan hari ini.",
  },
  {
    key: "jemput",
    title: "Menuju Jemput",
    description: "Kurir sedang menuju lokasi jemput.",
  },
  {
    key: "antar",
    title: "Dalam Pengantaran",
    description: "Barang sudah diambil dan sedang dalam perjalanan.",
  },
  {
    key: "terkirim",
    title: "Terkirim",
    description: "Pesanan telah sampai di tujuan.",
  },
];

const STATUS_INDEX: Record<OrderStatus, number> = {
  Menunggu: 0,
  Divalidasi: 1,
  Pickup: 2,
  Pengantaran: 3,
  Selesai: 4,
  Bermasalah: 3,
  Dibatalkan: 0,
};

export function buildTimeline(
  status: OrderStatus,
  times: Partial<Record<string, string>> = {},
  issue?: string,
): TimelineStep[] {
  if (status === "Dibatalkan") {
    return [
      { ...BASE_STEPS[0], state: "done", time: times.validasi },
      {
        key: "batal",
        title: "Dibatalkan",
        description: issue ?? "Pesanan dibatalkan atas permintaan customer.",
        state: "issue",
        time: times.batal,
      },
    ];
  }

  const activeIndex = STATUS_INDEX[status];

  return BASE_STEPS.map((step, index) => {
    let state: TimelineState = "pending";
    if (status === "Selesai") {
      state = "done";
    } else if (index < activeIndex) {
      state = "done";
    } else if (index === activeIndex) {
      state = status === "Bermasalah" ? "issue" : "active";
    }

    const description =
      status === "Bermasalah" && index === activeIndex && issue
        ? issue
        : step.description;

    return {
      ...step,
      description,
      state,
      time: times[step.key],
    };
  });
}

export const SEED_ORDERS: CustomerOrder[] = [
  {
    id: "JMS-24568",
    service: "Frozen",
    description: "Frozen food: nugget, sosis, kentang",
    weightKg: 25,
    packageCount: 4,
    packageUnit: "dus",
    notes: "Simpan di suhu -18°C, jangan dibalik.",
    pickup: PICKUP_ADDRESSES[0],
    dropoff: DROPOFF_ADDRESSES[1],
    scheduleLabel: "Hari ini (SDD)",
    scheduleWindow: "15.00 – 17.00",
    distanceKm: 12.4,
    quote: calculateQuote({
      weightKg: 25,
      service: "Frozen",
      distanceKm: 12.4,
      promoCode: "JAMSUMKMI0",
    }),
    paymentMethod: "Transfer",
    status: "Pengantaran",
    createdAt: "2026-11-29T13:10:00+07:00",
    createdLabel: "Hari ini, 13.10",
    driver: DRIVER,
    timeline: buildTimeline("Pengantaran", {
      validasi: "14.05",
      jadwal: "14.20",
      jemput: "15.02",
      antar: "16.10",
    }),
  },
  {
    id: "JMS-24391",
    service: "Frozen",
    description: "Daging beku sapi",
    weightKg: 15,
    packageCount: 3,
    packageUnit: "box",
    pickup: PICKUP_ADDRESSES[0],
    dropoff: DROPOFF_ADDRESSES[0],
    scheduleLabel: "27 Nov 2026",
    scheduleWindow: "13.00 – 15.00",
    distanceKm: 5.2,
    quote: calculateQuote({ weightKg: 15, service: "Frozen", distanceKm: 5.2 }),
    paymentMethod: "COD",
    status: "Selesai",
    createdAt: "2026-11-27T10:20:00+07:00",
    createdLabel: "27 Nov 2026",
    driver: DRIVER,
    timeline: buildTimeline("Selesai", {
      validasi: "10.32",
      jadwal: "11.05",
      jemput: "12.48",
      antar: "13.20",
      terkirim: "14.02",
    }),
  },
  {
    id: "JMS-24107",
    service: "Chilled",
    description: "Produk dairy & sayur segar",
    weightKg: 30,
    packageCount: 6,
    packageUnit: "box",
    pickup: PICKUP_ADDRESSES[1],
    dropoff: DROPOFF_ADDRESSES[1],
    scheduleLabel: "26 Nov 2026",
    scheduleWindow: "15.00 – 17.00",
    distanceKm: 12.4,
    quote: calculateQuote({ weightKg: 30, service: "Chilled", distanceKm: 12.4 }),
    paymentMethod: "QRIS",
    status: "Selesai",
    createdAt: "2026-11-26T11:05:00+07:00",
    createdLabel: "26 Nov 2026",
    driver: { ...DRIVER, name: "Rina Wati", vehicle: "Motor Box Pendingin", plate: "B 5678 JMS", rating: 4.8 },
    rating: 5,
    timeline: buildTimeline("Selesai", {
      validasi: "11.18",
      jadwal: "11.40",
      jemput: "13.15",
      antar: "14.05",
      terkirim: "15.48",
    }),
  },
  {
    id: "JMS-24077",
    service: "Chilled",
    description: "Sambal kemasan & lauk siap saji",
    weightKg: 12,
    packageCount: 2,
    packageUnit: "dus",
    pickup: PICKUP_ADDRESSES[0],
    dropoff: DROPOFF_ADDRESSES[1],
    scheduleLabel: "22 Nov 2026",
    scheduleWindow: "13.00 – 15.00",
    distanceKm: 12.4,
    quote: calculateQuote({ weightKg: 12, service: "Chilled", distanceKm: 12.4 }),
    paymentMethod: "Transfer",
    status: "Bermasalah",
    createdAt: "2026-11-22T09:40:00+07:00",
    createdLabel: "22 Nov 2026",
    driver: DRIVER,
    issue: "Suhu box tercatat 8°C saat tiba. Tim CS sedang menindaklanjuti laporan Anda.",
    complaint: true,
    timeline: buildTimeline(
      "Bermasalah",
      {
        validasi: "09.52",
        jadwal: "10.10",
        jemput: "11.30",
        antar: "12.05",
      },
      "Suhu box tercatat 8°C saat tiba. Tim CS sedang menindaklanjuti.",
    ),
  },
  {
    id: "JMS-24093",
    service: "Frozen",
    description: "Es krim kemasan 1 liter",
    weightKg: 8,
    packageCount: 2,
    packageUnit: "box",
    pickup: PICKUP_ADDRESSES[0],
    dropoff: DROPOFF_ADDRESSES[0],
    scheduleLabel: "24 Nov 2026",
    scheduleWindow: "10.00 – 12.00",
    distanceKm: 4.8,
    quote: calculateQuote({ weightKg: 8, service: "Frozen", distanceKm: 4.8 }),
    paymentMethod: "Transfer",
    status: "Dibatalkan",
    createdAt: "2026-11-24T08:15:00+07:00",
    createdLabel: "24 Nov 2026",
    timeline: buildTimeline(
      "Dibatalkan",
      { validasi: "08.20", batal: "08.45" },
      "Dibatalkan karena jadwal penerima berubah.",
    ),
  },
];
