import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function StepProgress({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="flex w-full">
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={i} className="relative flex flex-1 flex-col items-center">
            {i < steps.length - 1 && (
              <div className={cn("absolute left-1/2 top-4 h-px w-full -translate-y-1/2 transition", done ? "bg-primary" : "bg-border")} />
            )}
            <div
              className={cn(
                "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition",
                done && "border-primary bg-primary text-primary-foreground",
                active && "border-primary bg-primary/10 text-primary",
                !done && !active && "border-border bg-background text-muted-foreground"
              )}
            >
              {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </div>
            <span
              className={cn(
                "mt-3 hidden px-1 text-center text-[11px] uppercase tracking-wider text-muted-foreground sm:block",
                active && "text-foreground"
              )}
            >
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
