import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function MobileHeader({
  title,
  subtitle,
  backHref = "/",
  action,
  className,
}: {
  title: string;
  subtitle?: string;
  backHref?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex items-center gap-3 bg-canvas/92 px-4 py-3 backdrop-blur-md",
        className,
      )}
    >
      <Link
        href={backHref}
        aria-label="Kembali"
        className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-white text-ink-soft transition-colors active:bg-brand-soft"
      >
        <ArrowLeft className="size-[18px]" strokeWidth={2} />
      </Link>
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-[15px] leading-tight font-bold tracking-[-0.2px]">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-0.5 truncate text-[10.5px] text-ink-muted">{subtitle}</p>
        ) : null}
      </div>
      {action}
    </header>
  );
}

export function TabHeader({
  title,
  subtitle,
  action,
  backHref,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  backHref?: string;
}) {
  return (
    <header
      className={cn(
        "flex items-start justify-between gap-3 px-4 pt-4 pb-2",
        backHref && "sticky top-0 z-30 items-center bg-canvas/92 backdrop-blur-md",
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        {backHref ? (
          <Link
            href={backHref}
            aria-label="Kembali"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-white text-ink-soft transition-colors active:bg-brand-soft"
          >
            <ArrowLeft className="size-[18px]" strokeWidth={2} />
          </Link>
        ) : null}
        <div className="min-w-0">
          <h1 className="truncate text-[20px] leading-tight font-extrabold tracking-[-0.6px]">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-1 truncate text-[11px] text-ink-muted">{subtitle}</p>
          ) : null}
        </div>
      </div>
      {action}
    </header>
  );
}

export function SectionHeading({
  title,
  actionLabel,
  actionHref,
}: {
  title: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="mb-2.5 flex items-center justify-between">
      <h2 className="text-[13px] font-bold tracking-[-0.2px]">{title}</h2>
      {actionLabel && actionHref ? (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-0.5 text-[10.5px] font-semibold text-brand-deep"
        >
          {actionLabel}
          <ChevronRight className="size-3" />
        </Link>
      ) : null}
    </div>
  );
}
