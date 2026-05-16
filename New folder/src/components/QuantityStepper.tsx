import { Minus, Plus } from "lucide-react";
import { cn } from "../utils/cn";

export function QuantityStepper({
  value,
  onChange,
  className,
}: {
  value: number;
  onChange: (value: number) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-xl border border-white/10 bg-white/5",
        className
      )}
    >
      <button
        className="grid h-10 w-10 place-items-center text-white/80 hover:bg-white/10"
        onClick={() => onChange(Math.max(1, value - 1))}
        aria-label="Decrease quantity"
      >
        <Minus className="h-4 w-4" />
      </button>
      <div className="min-w-10 px-2 text-center text-sm font-black text-white">{value}</div>
      <button
        className="grid h-10 w-10 place-items-center text-white/80 hover:bg-white/10"
        onClick={() => onChange(Math.min(99, value + 1))}
        aria-label="Increase quantity"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
