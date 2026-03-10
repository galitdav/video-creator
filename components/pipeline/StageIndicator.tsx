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
                    className="absolute inset-0 rounded-full bg-gradient-to-br from-[#e879f9] to-[#a855f7] shadow-[0_0_14px_rgba(232,121,249,0.45)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {isComplete && (
                  <div className="absolute inset-0 rounded-full border border-[#a855f7]/40 bg-[#a855f7]/10" />
                )}
                <span className={cn(
                  "relative z-10 text-sm font-bold transition-colors",
                  isActive && "text-white",
                  isComplete && "text-success",
                  !isActive && !isComplete && "text-text-muted/50"
                )}>
                  {isComplete ? "✓" : stage.id}
                </span>
              </div>
              <span className={cn(
                "text-xs font-semibold tracking-wide transition-colors",
                isActive && "text-[#e879f9]",
                isComplete && "text-text-muted/70",
                !isActive && !isComplete && "text-text-muted/35"
              )}>
                {stage.label}
              </span>
            </div>
            {i < STAGES.length - 1 && (
              <div className={cn(
                "mb-5 h-px w-12 transition-colors",
                current > stage.id
                  ? "bg-gradient-to-r from-[#a855f7]/50 to-[#a855f7]/20"
                  : "bg-border"
              )} />
            )}
          </div>
        );
      })}
    </div>
  );
}
