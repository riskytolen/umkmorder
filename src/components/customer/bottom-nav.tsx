"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { History, House, PackagePlus, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Beranda", icon: House, match: (path: string) => path === "/" },
  {
    href: "/pesan/barang",
    label: "Pesan",
    icon: PackagePlus,
    match: (path: string) => path.startsWith("/pesan"),
  },
  {
    href: "/riwayat",
    label: "Riwayat",
    icon: History,
    match: (path: string) => path.startsWith("/riwayat") || path.startsWith("/pesanan"),
  },
  {
    href: "/akun",
    label: "Akun",
    icon: UserRound,
    match: (path: string) => path.startsWith("/akun"),
  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-[520px] border-t border-line/80 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
      <div className="grid h-[62px] grid-cols-4">
        {items.map((item) => {
          const active = item.match(pathname);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className="relative flex flex-col items-center justify-center gap-1"
            >
              <span
                className={cn(
                  "grid h-7 min-w-11 place-items-center rounded-full transition-colors",
                  active ? "bg-brand-soft text-brand-dark" : "text-[#697773]",
                )}
              >
                <Icon className="size-[19px]" strokeWidth={active ? 2.2 : 1.8} />
              </span>
              <span
                className={cn(
                  "text-[9.5px] leading-none",
                  active ? "font-bold text-brand-dark" : "font-medium text-[#697773]",
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
