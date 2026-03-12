"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Stage } from "@/hooks/usePipeline";

const STAGES: { id: Stage; label: string }[] = [
  { id: 1, label: "Idea" },
  { id: 2, label: "Scenes" },
  { id: 3, label: "Images" },
  { id: 4, label: "Video" },
];

export function StageIndicator({ current }: { current: Stage }) {
  return (
    <div className="flex items-center justify-center gap-0">
      {STAGES.map((stage, i) => {
        const isComplete = current > stage.id;
        const isActive = current === stage.id;
        return (
          <div key={stage.id} className="flex items-center">
            <div className="flex flex-col items-center gap-1.5">
              <div className="relative flex h-8 w-8 items-center justify-center">
                {isActive && (
                  <motion.div
                    layoutId="active-ring"
                    className="absolute inset-0 bg-[#f72585]"
                    style={{ boxShadow: "0 0 16px rgba(247,37,133,0.7), 0 0 32px rgba(247,37,133,0.3)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {isComplete && (
                  <div className="absolute inset-0 border border-[#f72585]/40 bg-[#f72585]/10" />
                )}
                <span className={cn(
                  "relative z-10 text-sm font-black transition-colors",
                  isActive && "text-white",
                  isComplete && "text-[#4cc9f0]",
                  !isActive && !isComplete && "text-[#2a2a3e]"
                )}>
                  {isComplete ? "✓" : stage.id}
                </span>
              </div>
              <span className={cn(
                "text-[10px] font-bold uppercase tracking-widest transition-colors",
                isActive && "text-[#f72585]",
                isComplete && "text-[#4cc9f0]/60",
                !isActive && !isComplete && "text-[#2a2a3e]"
              )}>
                {stage.label}
              </span>
            </div>
            {i < STAGES.length - 1 && (
              <div className={cn(
                "mb-5 h-px w-12 transition-all",
                current > stage.id
                  ? "bg-[#f72585]/50 shadow-[0_0_4px_rgba(247,37,133,0.4)]"
                  : "bg-[#1c1c2e]"
              )} />
            )}
          </div>
        );
      })}
    </div>
  );
}
