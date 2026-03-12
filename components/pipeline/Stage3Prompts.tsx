"use client";

import { motion } from "framer-motion";
import { ImageIcon, ArrowRight, ArrowLeft, Clapperboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PromptCard } from "@/components/shared/PromptCard";
import type { SceneWithPrompts } from "@/lib/validators";
import { formatSceneIndex } from "@/lib/utils";

interface Stage3PromptsProps {
  scenes: SceneWithPrompts[];
  onAdvance: () => void;
  onBack: () => void;
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardAnim = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
};

export function Stage3Prompts({ scenes, onAdvance, onBack }: Stage3PromptsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ type: "spring", stiffness: 280, damping: 26 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3">
        <ImageIcon className="h-3.5 w-3.5 text-[#f72585]" />
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#525870]">
          4 Midjourney prompts per scene — click any to copy
        </p>
      </div>

      <motion.div className="space-y-4" variants={container} initial="hidden" animate="visible">
        {scenes.map((scene) => (
          <motion.div
            key={scene.index}
            variants={cardAnim}
            style={{ borderRadius: 0 }}
            className="overflow-hidden border border-[#1c1c2e] bg-[#08080f] transition-all hover:border-[#f72585]/25"
          >
            <div className="flex items-center gap-3 border-b border-[#1c1c2e] bg-[#0d0d18] px-5 py-3">
              <Clapperboard className="h-3.5 w-3.5 text-[#f72585]" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#f72585]/50">
                {formatSceneIndex(scene.index)}
              </span>
              <span className="text-sm font-black uppercase tracking-wide text-white">{scene.title}</span>
            </div>

            <div className="grid grid-cols-1 gap-2 p-4 md:grid-cols-2">
              {scene.imagePrompts.map((prompt, i) => (
                <PromptCard
                  key={i}
                  prompt={prompt}
                  index={i}
                  sceneIndex={scene.index}
                  type="image"
                />
              ))}
            </div>

            {scene.voiceover && (
              <div className="border-t border-[#1c1c2e] bg-[#0d0d18] px-5 py-3">
                <p className="text-xs text-[#525870]">
                  <span className="font-bold uppercase tracking-wider text-[#f72585]/50">VO: </span>
                  <span className="italic">{scene.voiceover}</span>
                </p>
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          style={{ borderRadius: 0 }}
          className="flex-1 flex items-center justify-center gap-2 border border-[#1c1c2e] bg-transparent py-3 text-xs font-bold uppercase tracking-widest text-[#525870] transition-all hover:border-[#4cc9f0]/30 hover:text-[#4cc9f0]"
        >
          <ArrowLeft className="h-4 w-4" />
          Edit Scenes
        </button>
        <button
          onClick={onAdvance}
          style={{ borderRadius: 0, boxShadow: "0 0 24px rgba(247,37,133,0.4)" }}
          className="flex-1 flex items-center justify-center gap-2 border border-[#f72585] bg-[#f72585] py-3 text-xs font-black uppercase tracking-widest text-white transition-all hover:bg-transparent hover:text-[#f72585]"
        >
          Video Prompts
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}
