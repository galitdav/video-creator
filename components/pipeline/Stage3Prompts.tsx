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
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardAnim = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease: "easeOut" } },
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
      <div className="flex items-center gap-2">
        <ImageIcon className="h-4 w-4 text-[#e879f9]" />
        <p className="text-sm text-text-muted">
          4 Midjourney image prompts per scene — click any to copy.
        </p>
      </div>

      <motion.div className="space-y-6" variants={container} initial="hidden" animate="visible">
        {scenes.map((scene) => (
          <motion.div
            key={scene.index}
            variants={cardAnim}
            className="rounded-lg border border-border bg-surface overflow-hidden transition-all hover:border-[#2e1e47] hover:shadow-[0_2px_24px_rgba(168,85,247,0.08)]"
          >
            <div className="flex items-center gap-2 border-b border-border bg-surface-raised px-5 py-3">
              <Clapperboard className="h-4 w-4 text-[#e879f9]" />
              <span className="font-mono text-xs text-text-muted/70">{formatSceneIndex(scene.index)}</span>
              <span className="text-sm font-bold text-text-primary">{scene.title}</span>
            </div>

            <div className="grid grid-cols-1 gap-3 p-5 md:grid-cols-2">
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
              <div className="border-t border-border bg-surface-raised px-5 py-3">
                <p className="text-xs text-text-muted">
                  <span className="font-semibold text-[#e879f9]/60">Voiceover: </span>
                  <span className="italic">{scene.voiceover}</span>
                </p>
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Edit Scenes
        </Button>
        <Button variant="gradient" onClick={onAdvance} className="flex-1">
          <ArrowRight className="mr-2 h-4 w-4" />
          Video Prompts
        </Button>
      </div>
    </motion.div>
  );
}
