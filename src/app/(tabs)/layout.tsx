import type { ReactNode } from "react";

export default function TabsLayout({ children }: { children: ReactNode }) {
  return <main className="min-h-dvh pb-[env(safe-area-inset-bottom)]">{children}</main>;
}
