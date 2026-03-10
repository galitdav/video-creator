"use client";

import { motion } from "framer-motion";

interface LoadingPulseProps {
  label?: string;
}

export function LoadingPulse({ label = "Thinking…" }: LoadingPulseProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="block h-2.5 w-2.5 rounded-full bg-accent"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
          />
        ))}
      </div>
      <p className="text-sm text-text-muted">{label}</p>
    </div>
  );
}
