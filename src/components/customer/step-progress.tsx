import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { step: 1, label: "Isi Barang" },
  { step: 2, label: "Alamat" },
  { step: 3, label: "Tarif" },
  { step: 4, label: "Konfirmasi" },
];

export function StepProgress({ current }: { current: 1 | 2 | 3 | 4 }) {
  const progress = ((current - 1) / (steps.length - 1)) * 75;

  return (
    <div className="relative px-4 pb-3">
      <div className="absolute top-[26px] right-[12.5%] left-[12.5%] h-[2px] bg-line" />
      <div
        className="absolute top-[26px] left-[12.5%] h-[2px] rounded-full bg-brand transition-all duration-300"
        style={{ width: `${progress}%` }}
      />
      <ol className="relative grid grid-cols-4">
        {steps.map((item) => {
          const done = item.step < current;
          const active = item.step === current;
          return (
            <li key={item.step} className="flex flex-col items-center gap-1.5">
              <span
                className={cn(
                  "relative z-10 grid size-[26px] place-items-center rounded-full border-2 text-[10.5px] font-bold transition-colors",
                  done && "border-brand bg-brand text-white",
                  active && "border-brand bg-white text-brand-dark ring-4 ring-brand/12",
                  !done && !active && "border-line-strong bg-white text-[#697773]",
                )}
              >
                {done ? <Check className="size-3.5" strokeWidth={3} /> : item.step}
              </span>
              <span
                className={cn(
                  "text-center text-[9.5px] leading-none",
                  active ? "font-bold text-brand-dark" : done ? "font-medium text-ink-soft" : "text-[#697773]",
                )}
              >
                {item.label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
