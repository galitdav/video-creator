"use client";

import { motion } from "framer-motion";
import { Wand2, Plus, Trash2, ArrowLeft, ArrowRight } from "lucide-react";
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
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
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
      {/* Info banner */}
      <div className="flex items-center gap-3 border border-[#f72585]/20 bg-[#f72585]/5 px-4 py-2.5">
        <div className="h-1 w-1 bg-[#f72585] shadow-[0_0_6px_#f72585]" />
        <p className="text-xs font-medium text-[#525870]">
          Scenes generated from your idea — edit before generating prompts.
        </p>
      </div>

      {/* Image size selector */}
      <div className="space-y-2">
        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#525870]">Image Size</label>
        <div className="flex flex-wrap gap-2">
          {RATIOS.map((r) => (
            <button
              key={r.value}
              type="button"
              onClick={() => onSetRatio(r.value)}
              style={{ borderRadius: 0 }}
              className={`flex flex-col items-center border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                imageRatio === r.value
                  ? "border-[#4cc9f0] bg-[#4cc9f0]/10 text-[#4cc9f0] shadow-[0_0_12px_rgba(76,201,240,0.25)]"
                  : "border-[#1c1c2e] bg-[#08080f] text-[#525870] hover:border-[#4cc9f0]/30 hover:text-white"
              }`}
            >
              <span>{r.label}</span>
              <span className={`text-[9px] font-semibold ${imageRatio === r.value ? "text-[#4cc9f0]/70" : "text-[#3a3a5c]"}`}>{r.hint}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.div className="space-y-3" variants={container} initial="hidden" animate="visible">
        {scenes.map((scene) => (
          <motion.div
            key={scene.index}
            variants={item}
            className="border border-[#1c1c2e] bg-[#08080f] p-5 space-y-3 transition-all hover:border-[#f72585]/20"
            style={{ borderRadius: 0 }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#f72585]/50">
                {formatSceneIndex(scene.index)}
              </span>
              {scenes.length > 1 && (
                <button
                  onClick={() => onRemoveScene(scene.index)}
                  className="text-[#2a2a3e] hover:text-[#ff4444] transition-colors"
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
              style={{ borderRadius: 0 }}
              className="w-full border border-transparent bg-transparent px-0 text-base font-black uppercase tracking-tight text-white placeholder:font-normal placeholder:normal-case placeholder:text-[#2a2a3e] focus:border-[#1c1c2e] focus:bg-[#0d0d18] focus:px-2 focus:outline-none transition-all"
            />

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-[0.15em] text-[#3a3a5c]">Visual Description</label>
              <textarea
                value={scene.description}
                onChange={(e) => onUpdateScene(scene.index, { description: e.target.value })}
                rows={2}
                placeholder="What the camera sees — drives your image and video prompts"
                style={{ borderRadius: 0 }}
                className="w-full resize-none border border-[#1c1c2e] bg-[#0d0d18] px-3 py-2 text-sm text-white placeholder:text-[#2a2a3e] focus:border-[#4cc9f0]/40 focus:outline-none focus:ring-1 focus:ring-[#4cc9f0]/10"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-[0.15em] text-[#3a3a5c]">Voiceover (optional)</label>
              <textarea
                value={scene.voiceover}
                onChange={(e) => onUpdateScene(scene.index, { voiceover: e.target.value })}
                rows={1}
                placeholder="What is spoken over this scene…"
                style={{ borderRadius: 0 }}
                className="w-full resize-none border border-[#1c1c2e] bg-[#0d0d18] px-3 py-2 text-sm italic text-white placeholder:not-italic placeholder:text-[#2a2a3e] focus:border-[#4cc9f0]/40 focus:outline-none focus:ring-1 focus:ring-[#4cc9f0]/10"
              />
            </div>
          </motion.div>
        ))}
      </motion.div>

      {scenes.length < 8 && (
        <button
          onClick={onAddScene}
          style={{ borderRadius: 0 }}
          className="flex w-full items-center justify-center gap-2 border border-dashed border-[#1c1c2e] py-3 text-xs font-bold uppercase tracking-widest text-[#3a3a5c] transition-all hover:border-[#f72585]/30 hover:text-[#f72585]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Scene
        </button>
      )}

      <div className="flex gap-3">
        <button
          onClick={onBack}
          style={{ borderRadius: 0 }}
          className="flex-1 flex items-center justify-center gap-2 border border-[#1c1c2e] bg-transparent py-3 text-xs font-bold uppercase tracking-widest text-[#525870] transition-all hover:border-[#4cc9f0]/30 hover:text-[#4cc9f0]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <button
          onClick={onGenerate}
          disabled={!canGenerate}
          style={{
            borderRadius: 0,
            boxShadow: canGenerate ? "0 0 24px rgba(247,37,133,0.4)" : undefined,
          }}
          className="flex-1 flex items-center justify-center gap-2 border border-[#f72585] bg-[#f72585] py-3 text-xs font-black uppercase tracking-widest text-white transition-all hover:bg-transparent hover:text-[#f72585] disabled:cursor-not-allowed disabled:border-[#1c1c2e] disabled:bg-[#1c1c2e] disabled:text-[#2a2a3e] disabled:shadow-none"
        >
          <Wand2 className="h-4 w-4" />
          Generate
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}
