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
  const isImg = type === "image";

  return (
    <motion.div
      style={{
        borderRadius: 0,
        borderLeft: `2px solid ${isImg ? "rgba(247,37,133,0.5)" : "rgba(76,201,240,0.5)"}`,
      }}
      className="group relative border border-[#1c1c2e] bg-[#0d0d18] p-3 transition-all hover:bg-[#12121e]"
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      whileHover={{
        boxShadow: isImg
          ? "0 0 16px rgba(247,37,133,0.08)"
          : "0 0 16px rgba(76,201,240,0.08)",
      }}
    >
      <div className="mb-2 flex items-center justify-between">
        <span
          className="font-mono text-[10px] font-black uppercase tracking-[0.15em]"
          style={{ color: isImg ? "rgba(247,37,133,0.7)" : "rgba(76,201,240,0.7)" }}
        >
          {isImg ? "IMG" : "VID"} {index + 1}
        </span>
        <button
          onClick={() => copy(prompt, key)}
          style={{ borderRadius: 0 }}
          className="flex items-center gap-1 border border-transparent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#3a3a5c] transition-all hover:border-[#f72585]/20 hover:bg-[#f72585]/5 hover:text-[#f72585]"
        >
          {isCopied ? (
            <>
              <Check className="h-3 w-3 text-[#39ff14]" />
              <span className="text-[#39ff14]">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <p className="font-mono text-xs leading-relaxed text-[#525870]">{prompt}</p>
    </motion.div>
  );
}
