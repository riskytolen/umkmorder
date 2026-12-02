import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-5", className)}
      aria-hidden="true"
    >
      <path d="M3 5h13l-4 6H7l-4 7h7l4-6h4l3-7M11 19h10" />
    </svg>
  );
}

export function Brand({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="brand-gradient grid size-9 place-items-center rounded-[11px] text-white shadow-[0_8px_18px_-10px_rgba(23,105,232,0.85)]">
        <BrandMark className="size-[19px]" />
      </span>
      <span className="min-w-0">
        <b className="block truncate text-[15px] leading-none font-extrabold tracking-[-0.4px]">
          JAMS Logistics
        </b>
        <small className="mt-[3px] block text-[8.5px] font-semibold tracking-[1.4px] text-ink-muted uppercase">
          SDD UMKM
        </small>
      </span>
    </div>
  );
}
