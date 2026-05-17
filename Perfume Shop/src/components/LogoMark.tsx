import { useId } from "react";
import { motion } from "framer-motion";
import { cn } from "../utils/cn";

export function LogoMark({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const grad = `luxescent-grad-${uid}`;

  return (
    <div
      className={cn(
        "relative inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-200 via-amber-300 to-fuchsia-400 p-[1px]",
        "shadow-[0_18px_40px_-18px_rgba(251,191,36,0.85)]",
        className
      )}
      aria-hidden
    >
      <div className="grid h-full w-full place-items-center rounded-[14px] bg-zinc-950/35 backdrop-blur">
        <motion.svg
          viewBox="0 0 24 24"
          className="h-[22px] w-[22px]"
          initial={{ rotate: -2 }}
          animate={{ rotate: [ -2, 2, -2 ] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <defs>
            <linearGradient id={grad} x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE68A" />
              <stop offset="0.45" stopColor="#FBBF24" />
              <stop offset="1" stopColor="#D946EF" />
            </linearGradient>
          </defs>

          {/* bottle */}
          <path
            d="M10 3h4v2.2c0 .4.2.7.6.9l.4.2c.7.3 1 .8 1 1.6V19c0 1.1-.9 2-2 2h-4c-1.1 0-2-.9-2-2V7.9c0-.8.3-1.3 1-1.6l.4-.2c.4-.2.6-.5.6-.9V3Z"
            fill="none"
            stroke={`url(#${grad})`}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* cap */}
          <path
            d="M9.2 3.2c.4-1 1.1-1.2 2.8-1.2s2.4.2 2.8 1.2"
            fill="none"
            stroke={`url(#${grad})`}
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* scent trail */}
          <motion.path
            d="M7.3 11.2c1.3-1.1 2.7-1.1 4 0s2.7 1.1 4 0"
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeDasharray="18 10"
            animate={{ strokeDashoffset: [0, -28] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
          />

          {/* sparkle */}
          <motion.path
            d="M18.5 9.2l.7 1.5 1.5.7-1.5.7-.7 1.5-.7-1.5-1.5-.7 1.5-.7.7-1.5Z"
            fill="rgba(255,255,255,0.9)"
            animate={{ opacity: [0.55, 1, 0.55], scale: [0.95, 1.06, 0.95] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.svg>
      </div>
    </div>
  );
}
