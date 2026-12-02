import { Check, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TimelineStep } from "@/lib/customer/types";

function StepDot({ state }: { state: TimelineStep["state"] }) {
  if (state === "done") {
    return (
      <span className="relative z-10 grid size-[18px] place-items-center rounded-full bg-brand text-white">
        <Check className="size-2.5" strokeWidth={3.4} />
      </span>
    );
  }
  if (state === "active") {
    return (
      <span className="relative z-10 grid size-[18px] place-items-center rounded-full border-2 border-info bg-white">
        <span className="size-[7px] rounded-full bg-info" />
      </span>
    );
  }
  if (state === "issue") {
    return (
      <span className="relative z-10 grid size-[18px] place-items-center rounded-full bg-danger text-white">
        <TriangleAlert className="size-2.5" strokeWidth={2.6} />
      </span>
    );
  }
  return (
    <span className="relative z-10 grid size-[18px] place-items-center rounded-full border-2 border-line-strong bg-white">
      <span className="size-[5px] rounded-full bg-[#ccd7e6]" />
    </span>
  );
}

export function OrderTimeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="relative">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <li key={step.key} className="relative flex gap-3 pb-3.5 last:pb-0">
            <div className="relative flex w-[18px] shrink-0 justify-center">
              <StepDot state={step.state} />
              {!isLast ? (
                <span
                  className={cn(
                    "absolute top-[22px] bottom-[-2px] w-[2px] rounded-full",
                    step.state === "done" ? "bg-brand/45" : "bg-line",
                  )}
                />
              ) : null}
            </div>
            <div
              className={cn(
                "min-w-0 flex-1",
                step.state === "active" && "-mt-1 rounded-[12px] bg-[#eef4ff] px-2.5 py-2",
              )}
            >
              <div className="flex items-baseline justify-between gap-2">
                <b
                  className={cn(
                    "text-[11.5px] leading-tight font-bold",
                    step.state === "pending" ? "text-[#69788c] font-medium" : "text-ink",
                    step.state === "issue" && "text-[#b6483f]",
                  )}
                >
                  {step.title}
                </b>
                <span
                  className={cn(
                    "shrink-0 text-[9px] whitespace-nowrap",
                    step.state === "pending" ? "text-[#7b8a9e]" : "text-ink-muted",
                  )}
                >
                  {step.time ? `${step.time} WIB` : "—"}
                </span>
              </div>
              <p
                className={cn(
                  "mt-0.5 text-[10px] leading-snug",
                  step.state === "pending" ? "text-[#7b8a9e]" : "text-ink-muted",
                )}
              >
                {step.description}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
