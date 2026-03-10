"use client";

import { motion } from "framer-motion";
import { Wand2, Plus, Trash2, ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Scene } from "@/lib/validators";
import { formatSceneIndex } from "@/lib/utils";

const RATIOS = [
  { value: "16:9",  label: "16:9",  hint: "Landscape" },
  { value: "1:1",   label: "1:1",   hint: "Square" },
  { value: "4:5",   label: "4:5",   hint: "Portrait" },
  { value: "9:16",  label: "9:16",  hint: "Vertical" },
  { value: "21:9",  label: "21:9",  hint: "Cinematic" },
];

interface Stage2ScenesProps {
  scenes: Scene[];
  imageRatio: string;
  onUpdateScene: (index: number, updates: Partial<Scene>) => void;
  onAddScene: () => void;
  onRemoveScene: (index: number) => void;
  onSetRatio: (ratio: string) => void;
  onGenerate: () => void;
  onBack: () => void;
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease: "easeOut" } },
};

export function Stage2Scenes({
  scenes,
  imageRatio,
  onUpdateScene,
  onAddScene,
  onRemoveScene,
  onSetRatio,
  onGenerate,
  onBack,
}: Stage2ScenesProps) {
  const canGenerate = scenes.some((s) => s.description.trim().length > 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ type: "spring", stiffness: 280, damping: 26 }}
      className="space-y-5"
    >
      {/* Auto-generated banner */}
      <div className="flex items-center gap-2 rounded-lg border border-[#e879f9]/15 bg-[#e879f9]/5 px-3 py-2">
        <Sparkles className="h-3.5 w-3.5 text-[#e879f9] shrink-0" />
        <p className="text-xs text-text-muted">
          Scenes arranged from your idea — edit any field, add or remove scenes before generating prompts.
        </p>
      </div>

      {/* Image size selector */}
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-text-muted">Image size</label>
        <div className="flex flex-wrap gap-2">
          {RATIOS.map((r) => (
            <button
              key={r.value}
              type="button"
              onClick={() => onSetRatio(r.value)}
              className={`flex flex-col items-center rounded-lg border px-4 py-2 text-xs font-semibold transition-all ${
                imageRatio === r.value
                  ? "border-[#e879f9]/60 bg-gradient-to-br from-[#e879f9]/20 to-[#a855f7]/20 text-[#f0abfc] shadow-[0_0_12px_rgba(232,121,249,0.2)]"
                  : "border-border bg-surface-raised text-text-muted hover:border-[#e879f9]/30 hover:text-text-primary"
              }`}
            >
              <span className="font-bold">{r.label}</span>
              <span className={`text-[10px] ${imageRatio === r.value ? "text-[#f0abfc]/70" : "text-text-muted/60"}`}>{r.hint}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.div className="space-y-4" variants={container} initial="hidden" animate="visible">
        {scenes.map((scene) => (
          <motion.div
            key={scene.index}
            variants={item}
            className="rounded-lg border border-border bg-surface p-5 space-y-3 transition-all hover:border-[#2e1e47] hover:shadow-[0_2px_20px_rgba(168,85,247,0.06)]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-text-muted/70">{formatSceneIndex(scene.index)}</span>
              {scenes.length > 1 && (
                <button
                  onClick={() => onRemoveScene(scene.index)}
                  className="text-text-muted/30 hover:text-error transition-colors"
                  aria-label="Remove scene"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <input
              type="text"
              value={scene.title}
              onChange={(e) => onUpdateScene(scene.index, { title: e.target.value })}
              placeholder="Scene title"
              className="w-full rounded border border-transparent bg-transparent px-0 text-base font-bold text-text-primary placeholder:font-normal placeholder:text-text-muted/40 focus:border-border focus:bg-surface-raised focus:px-2 focus:outline-none transition-all"
            />

            <div className="space-y-1">
              <label className="text-xs font-semibold text-text-muted/70">Visual description</label>
              <textarea
                value={scene.description}
                onChange={(e) => onUpdateScene(scene.index, { description: e.target.value })}
                rows={2}
                placeholder="What the camera sees — drives your image and video prompts"
                className="w-full resize-none rounded border border-border bg-surface-raised px-3 py-2 text-sm text-text-primary placeholder:text-text-muted/40 focus:border-[#e879f9]/50 focus:outline-none focus:ring-1 focus:ring-[#e879f9]/30"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-text-muted/70">Voiceover (optional)</label>
              <textarea
                value={scene.voiceover}
                onChange={(e) => onUpdateScene(scene.index, { voiceover: e.target.value })}
                rows={1}
                placeholder="What is spoken over this scene…"
                className="w-full resize-none rounded border border-border bg-surface-raised px-3 py-2 text-sm italic text-text-primary placeholder:not-italic placeholder:text-text-muted/40 focus:border-[#e879f9]/50 focus:outline-none focus:ring-1 focus:ring-[#e879f9]/30"
              />
            </div>
          </motion.div>
        ))}
      </motion.div>

      {scenes.length < 8 && (
        <button
          onClick={onAddScene}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border py-3 text-sm font-semibold text-text-muted transition-all hover:border-[#e879f9]/40 hover:text-[#e879f9]"
        >
          <Plus className="h-4 w-4" />
          Add scene
        </button>
      )}

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button
          variant="gradient"
          onClick={onGenerate}
          disabled={!canGenerate}
          className="flex-1"
        >
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Image Prompts
        </Button>
      </div>
    </motion.div>
  );
}
