import React from "react";
import { cn } from "../utils/cn";

type Variant = "primary" | "secondary" | "ghost";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

export function Button({ className, variant = "primary", ...props }: Props) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950",
        props.disabled ? "opacity-60" : "hover:-translate-y-0.5 active:translate-y-0",
        variant === "primary" &&
          "bg-gradient-to-b from-amber-200 to-amber-400 text-zinc-950 shadow-[0_16px_40px_-18px_rgba(251,191,36,0.8)]",
        variant === "secondary" &&
          "bg-white/5 text-zinc-50 ring-1 ring-white/10 hover:bg-white/10",
        variant === "ghost" && "bg-transparent text-zinc-50 hover:bg-white/10",
        className
      )}
    />
  );
}
