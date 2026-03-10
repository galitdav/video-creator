"use client";

import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { useClipboard } from "@/hooks/useClipboard";

interface PromptCardProps {
  prompt: string;
  index: number;
  sceneIndex: number;
  type: "image" | "video";
}

export function PromptCard({ prompt, index, sceneIndex, type }: PromptCardProps) {
  const { copiedKey, copy } = useClipboard();
  const key = `${type}-${sceneIndex}-${index}`;
  const isCopied = copiedKey === key;

  return (
    <motion.div
      className="group relative rounded-lg border border-border bg-surface-raised p-3 border-l-2 border-l-[#e879f9]/30 transition-all hover:border-l-[#e879f9]/70 hover:shadow-[0_0_16px_rgba(232,121,249,0.07)]"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-xs font-semibold text-[#a855f7]/60">
          {type === "image" ? "IMG" : "VID"} {index + 1}
        </span>
        <button
          onClick={() => copy(prompt, key)}
          className="flex items-center gap-1 rounded px-2 py-0.5 text-xs font-semibold text-text-muted/60 transition-all hover:bg-[#e879f9]/10 hover:text-[#e879f9]"
        >
          {isCopied ? (
            <>
              <Check className="h-3 w-3 text-success" />
              <span className="text-success">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <p className="font-mono text-xs leading-relaxed text-text-primary/90">{prompt}</p>
    </motion.div>
  );
}
