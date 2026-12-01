import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const ctaClass =
  "cta-shadow flex h-[50px] w-full items-center justify-center gap-2 rounded-[14px] brand-gradient px-5 text-[14px] font-bold text-white transition-all active:scale-[0.99] disabled:pointer-events-none disabled:opacity-45 disabled:shadow-none";

export function CtaButton({ className, ...props }: ComponentProps<"button">) {
  return <button className={cn(ctaClass, className)} {...props} />;
}

export function CtaLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={cn(ctaClass, className)}>
      {children}
    </Link>
  );
}

export function StickyCta({
  children,
  hint,
}: {
  children: ReactNode;
  hint?: ReactNode;
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-[520px] border-t border-line/70 bg-white/95 px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+12px)] backdrop-blur-md">
      {hint ? <div className="mb-2 text-center text-[10px] text-ink-muted">{hint}</div> : null}
      {children}
    </div>
  );
}

export function FlowContent({ children }: { children: ReactNode }) {
  return <div className="px-4 pb-[120px]">{children}</div>;
}
