import type { ReactNode } from "react";
import { BottomNav } from "@/components/customer/bottom-nav";

export default function TabsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <main className="min-h-dvh pb-[calc(70px+env(safe-area-inset-bottom))]">{children}</main>
      <BottomNav />
    </>
  );
}
