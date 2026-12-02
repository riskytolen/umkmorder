"use client";

import { useState, useSyncExternalStore } from "react";
import {
  ChevronRight,
  FileText,
  Headphones,
  LogOut,
  MapPin,
  ShieldCheck,
  Store,
  Wallet,
} from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TabHeader } from "./headers";
import { CUSTOMER, DROPOFF_ADDRESSES, PICKUP_ADDRESSES } from "@/lib/customer/data";
import {
  MAX_DISTANCE_KM,
  MINIMUM_CHARGE,
  MINIMUM_WEIGHT_KG,
  PRICE_PER_KG,
} from "@/lib/customer/tariff";
import { rupiah } from "@/lib/customer/format";
import { useOrder } from "@/providers/order-provider";
import { cn } from "@/lib/utils";

type MenuKey = "profile" | "address" | "payment" | "help" | "terms" | "logout";

const MENU_KEYS = [
  "profile",
  "address",
  "payment",
  "help",
  "terms",
  "logout",
] as const;

const MENU_CHANGE_EVENT = "jams:menu-change";

function isMenuKey(value: string): value is MenuKey {
  return (MENU_KEYS as readonly string[]).includes(value);
}

function subscribeMenuParam(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(MENU_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(MENU_CHANGE_EVENT, onChange);
  };
}

function getMenuParamSnapshot() {
  return new URLSearchParams(window.location.search).get("menu") ?? "";
}

function getMenuParamServerSnapshot() {
  return "";
}

const menuItems: Array<{
  key: MenuKey;
  label: string;
  description: string;
  icon: typeof Store;
  danger?: boolean;
}> = [
  {
    key: "profile",
    label: "Profil Usaha",
    description: "Nama usaha, kontak, dan kategori",
    icon: Store,
  },
  {
    key: "address",
    label: "Alamat Tersimpan",
    description: "Alamat jemput dan tujuan favorit",
    icon: MapPin,
  },
  {
    key: "payment",
    label: "Metode Pembayaran",
    description: "Transfer, QRIS, dan COD",
    icon: Wallet,
  },
  {
    key: "help",
    label: "Pusat Bantuan",
    description: "FAQ dan customer service",
    icon: Headphones,
  },
  {
    key: "terms",
    label: "Syarat & Ketentuan",
    description: "Kebijakan layanan JAMS",
    icon: FileText,
  },
  {
    key: "logout",
    label: "Keluar",
    description: "Akhiri sesi di perangkat ini",
    icon: LogOut,
    danger: true,
  },
];

const titles: Record<MenuKey, string> = {
  profile: "Profil Usaha",
  address: "Alamat Tersimpan",
  payment: "Metode Pembayaran",
  help: "Pusat Bantuan",
  terms: "Syarat & Ketentuan",
  logout: "Keluar dari akun",
};

export function AccountView() {
  const { orders } = useOrder();
  const [menu, setMenu] = useState<MenuKey | null>(null);
  const menuParam = useSyncExternalStore(
    subscribeMenuParam,
    getMenuParamSnapshot,
    getMenuParamServerSnapshot,
  );
  const deepLinkMenu = isMenuKey(menuParam) ? menuParam : null;
  const activeMenu = menu ?? deepLinkMenu;

  function closeMenu() {
    setMenu(null);

    const url = new URL(window.location.href);
    if (!url.searchParams.has("menu")) return;

    url.searchParams.delete("menu");
    window.history.replaceState(
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
    window.dispatchEvent(new Event(MENU_CHANGE_EVENT));
  }

  const completed = orders.filter((order) => order.status === "Selesai").length;

  return (
    <div className="pb-5">
      <TabHeader
        title="Akun"
        subtitle="Kelola profil dan preferensi Anda"
        backHref="/"
      />

      <div className="px-4">
        <section className="brand-gradient relative overflow-hidden rounded-[18px] p-4 text-white">
          <div className="pointer-events-none absolute -top-8 -right-8 size-32 rounded-full bg-white/10" />
          <div className="relative flex items-center gap-3">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white/15 text-[17px] font-extrabold ring-2 ring-white/35">
              {CUSTOMER.initials}
            </span>
            <div className="min-w-0">
              <b className="block truncate text-[14px] font-extrabold tracking-[-0.2px]">
                {CUSTOMER.name}
              </b>
              <p className="mt-0.5 truncate text-[10.5px] text-white/85">
                {CUSTOMER.business}
              </p>
              <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[8.5px] font-semibold">
                <ShieldCheck className="size-2.5" /> Mitra UMKM
              </span>
            </div>
          </div>

          <div className="relative mt-3 grid grid-cols-3 divide-x divide-white/15 rounded-[12px] bg-white/10 py-2">
            <div className="text-center">
              <b className="block text-[14px] font-extrabold">{orders.length}</b>
              <span className="text-[8.5px] text-white/80">Total order</span>
            </div>
            <div className="text-center">
              <b className="block text-[14px] font-extrabold">{completed}</b>
              <span className="text-[8.5px] text-white/80">Selesai</span>
            </div>
            <div className="text-center">
              <b className="block text-[14px] font-extrabold">4.9</b>
              <span className="text-[8.5px] text-white/80">Rating</span>
            </div>
          </div>
        </section>

        <section className="panel mt-3 overflow-hidden border border-line/70">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setMenu(item.key)}
                className={cn(
                  "flex w-full items-center gap-3 px-3.5 py-3.5 text-left transition-colors active:bg-brand-mist",
                  index !== menuItems.length - 1 && "border-b border-line/70",
                )}
              >
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full",
                    item.danger
                      ? "bg-danger-soft text-danger"
                      : "bg-[#f2f7f5] text-[#4f7a6d]",
                  )}
                >
                  <Icon className="size-4" strokeWidth={1.8} />
                </span>
                <span className="min-w-0 flex-1">
                  <b
                    className={cn(
                      "block text-[11.5px] font-semibold",
                      item.danger && "text-danger",
                    )}
                  >
                    {item.label}
                  </b>
                  <span className="mt-0.5 block truncate text-[9.5px] text-ink-muted">
                    {item.description}
                  </span>
                </span>
                <ChevronRight className="size-4 shrink-0 text-[#7a8783]" />
              </button>
            );
          })}
        </section>

        <p className="mt-3 text-center text-[9px] text-[#697773]">
          JAMS Logistics · Versi demo 1.0
        </p>
      </div>

      <Dialog
        open={activeMenu !== null}
        onOpenChange={(open) => !open && closeMenu()}
      >
        <DialogContent className="max-h-[86dvh] gap-0 overflow-y-auto p-0 sm:max-w-[440px]">
          <DialogHeader className="border-b border-line px-4 py-3.5">
            <DialogTitle className="text-[14px]">
              {activeMenu ? titles[activeMenu] : "Akun"}
            </DialogTitle>
            <DialogDescription className="text-[10px] text-ink-muted">
              {activeMenu === "logout"
                ? "Anda dapat masuk kembali kapan saja."
                : "Data ini tersimpan pada profil customer demo."}
            </DialogDescription>
          </DialogHeader>

          <div className="px-4 py-4">
            {activeMenu === "profile" ? (
              <div className="grid gap-3">
                <div>
                  <span className="field-label">Nama pemilik</span>
                  <div className="rounded-[11px] bg-[#f7faf9] px-3 py-2.5 text-[12px] font-semibold">
                    {CUSTOMER.name}
                  </div>
                </div>
                <div>
                  <span className="field-label">Nama usaha</span>
                  <div className="rounded-[11px] bg-[#f7faf9] px-3 py-2.5 text-[12px] font-semibold">
                    {CUSTOMER.business}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <span className="field-label">WhatsApp</span>
                    <div className="rounded-[11px] bg-[#f7faf9] px-3 py-2.5 text-[11px] font-semibold">
                      {CUSTOMER.phone}
                    </div>
                  </div>
                  <div>
                    <span className="field-label">Kategori</span>
                    <div className="rounded-[11px] bg-[#f7faf9] px-3 py-2.5 text-[11px] font-semibold">
                      Frozen food
                    </div>
                  </div>
                </div>
                <div>
                  <span className="field-label">Email</span>
                  <div className="rounded-[11px] bg-[#f7faf9] px-3 py-2.5 text-[11px] font-semibold">
                    {CUSTOMER.email}
                  </div>
                </div>
                <p className="text-[9px] text-ink-muted">
                  Bergabung {CUSTOMER.joined}. Hubungi CS untuk mengubah data usaha.
                </p>
              </div>
            ) : null}

            {activeMenu === "address" ? (
              <div className="space-y-2.5">
                {[...PICKUP_ADDRESSES, ...DROPOFF_ADDRESSES].map((address, index) => (
                  <div
                    key={`${address.id}-${index}`}
                    className="rounded-[12px] border border-line p-3"
                  >
                    <div className="flex items-center gap-1.5">
                      <MapPin className="size-3 text-brand-deep" />
                      <b className="text-[11px] font-semibold">{address.label}</b>
                    </div>
                    <p className="mt-1 text-[9.5px] leading-snug text-ink-muted">
                      {address.detail}, {address.city}
                    </p>
                    <p className="mt-1 text-[9px] text-ink-muted">
                      {address.name} · {address.phone}
                    </p>
                  </div>
                ))}
                <p className="text-[9px] text-ink-muted">
                  Alamat dapat diubah saat membuat pesanan baru.
                </p>
              </div>
            ) : null}

            {activeMenu === "payment" ? (
              <div className="space-y-2.5">
                <div className="rounded-[12px] border border-brand/25 bg-brand-mist p-3">
                  <b className="text-[11px] font-semibold">Transfer Bank BCA</b>
                  <p className="mt-0.5 text-[9.5px] text-ink-muted">
                    •••• 8821 · a.n. Dapur UMKM Berkah
                  </p>
                  <span className="mt-1.5 inline-block rounded-full bg-white px-2 py-0.5 text-[8.5px] font-semibold text-brand-dark">
                    Utama
                  </span>
                </div>
                <div className="rounded-[12px] border border-line p-3 opacity-80">
                  <b className="text-[11px] font-semibold">QRIS</b>
                  <p className="mt-0.5 text-[9.5px] text-ink-muted">
                    Aktif otomatis saat checkout.
                  </p>
                </div>
                <div className="rounded-[12px] border border-line p-3 opacity-80">
                  <b className="text-[11px] font-semibold">COD</b>
                  <p className="mt-0.5 text-[9.5px] text-ink-muted">
                    Bayar tunai ke kurir, maksimal Rp500.000.
                  </p>
                </div>
              </div>
            ) : null}

            {activeMenu === "help" ? (
              <div className="space-y-3">
                <a
                  href="https://wa.me/6281290001122?text=Halo%20JAMS%20Logistics%2C%20saya%20butuh%20bantuan."
                  target="_blank"
                  rel="noreferrer"
                  className="brand-gradient flex items-center justify-between rounded-[12px] px-3 py-3"
                >
                  <span className="text-[11px] font-semibold text-white">
                    Chat customer service
                  </span>
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-[9px] text-white">
                    08.00 – 20.00
                  </span>
                </a>
                {[
                  {
                    q: "Bagaimana cara menghitung tarif?",
                    a: `Tarif ${rupiah(PRICE_PER_KG)}/kg dengan minimum ${MINIMUM_WEIGHT_KG} kg (${rupiah(MINIMUM_CHARGE)}). Satu area layanan 0–${MAX_DISTANCE_KM} km; cold chain sudah termasuk.`,
                  },
                  {
                    q: "Apakah barang frozen dijamin beku?",
                    a: "Ya. Barang frozen dibawa dengan box pendingin dan suhu diperiksa saat jemput dan antar.",
                  },
                  {
                    q: "Bagaimana jika barang terlambat?",
                    a: "Hubungi CS melalui WhatsApp. Tim kami akan mengecek posisi kurir dan memberi estimasi terbaru.",
                  },
                ].map((item) => (
                  <div key={item.q} className="rounded-[12px] border border-line p-3">
                    <b className="text-[10.5px] font-semibold">{item.q}</b>
                    <p className="mt-1 text-[9.5px] leading-relaxed text-ink-muted">{item.a}</p>
                  </div>
                ))}
              </div>
            ) : null}

            {activeMenu === "terms" ? (
              <div className="space-y-2.5 text-[9.5px] leading-relaxed text-ink-muted">
                <p>
                  <b className="text-[10.5px] text-ink">1. Layanan.</b> JAMS Logistics
                  menyediakan pengiriman same day delivery untuk produk frozen dan
                  chilled di area layanan maksimal 20 km dari titik jemput.
                </p>
                <p>
                  <b className="text-[10.5px] text-ink">2. Cold chain.</b> Produk frozen
                  wajib dikemas dalam box pendingin. Suhu diperiksa saat jemput dan antar.
                  Penyimpangan suhu dicatat dan dilaporkan.
                </p>
                <p>
                  <b className="text-[10.5px] text-ink">3. Pembatalan.</b> Pesanan dapat
                  dibatalkan sebelum kurir menjemput barang. Setelah pickup, pembatalan
                  mengikuti kebijakan biaya perjalanan.
                </p>
                <p>
                  <b className="text-[10.5px] text-ink">4. Klaim.</b> Klaim kerusakan
                  disampaikan maksimal 1x24 jam setelah barang diterima dengan bukti foto.
                </p>
                <p className="text-[8.5px] text-[#697773]">
                  Dokumen ini adalah contoh untuk prototype aplikasi.
                </p>
              </div>
            ) : null}

            {activeMenu === "logout" ? (
              <div>
                <p className="text-[10.5px] leading-relaxed text-ink-muted">
                  Anda akan keluar dari akun <b>{CUSTOMER.business}</b>. Pesanan yang
                  sedang berjalan tetap diproses oleh tim JAMS.
                </p>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={closeMenu}
                    className="h-10 flex-1 rounded-[11px] border border-line-strong bg-white text-[11px] font-semibold text-ink-soft"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      closeMenu();
                      toast.success("Anda telah keluar (demo)");
                    }}
                    className="h-10 flex-1 rounded-[11px] bg-danger text-[11px] font-bold text-white"
                  >
                    Keluar
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
