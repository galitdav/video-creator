"use client";

import { motion } from "framer-motion";

interface LoadingPulseProps {
  label?: string;
}

export function LoadingPulse({ label = "Thinking…" }: LoadingPulseProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-5 py-16">
      <div className="flex gap-2">
        {[
          "rgba(247,37,133,1)",
          "rgba(114,9,183,1)",
          "rgba(76,201,240,1)",
        ].map((color, i) => (
          <motion.span
            key={i}
            className="block h-2 w-2"
            style={{ backgroundColor: color, borderRadius: 0, boxShadow: `0 0 8px ${color}` }}
            animate={{ opacity: [0.2, 1, 0.2], scaleY: [0.5, 1.4, 0.5] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.18,
            }}
          />
        ))}
      </div>
      <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#525870]">{label}</p>
    </div>
  );
}
