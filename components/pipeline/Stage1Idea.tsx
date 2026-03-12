"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { VideoIdea } from "@/lib/validators";

const STYLES = [
  "Pixar 3D Animation",
  "Anime / Niji",
  "Photorealistic",
  "Watercolor illustration",
  "Studio Ghibli",
];

interface Stage1IdeaProps {
  onSubmit: (idea: VideoIdea) => void;
}

export function Stage1Idea({ onSubmit }: Stage1IdeaProps) {
  const [idea, setIdea] = useState("");
  const [style, setStyle] = useState(STYLES[0]);
  const [customStyle, setCustomStyle] = useState("");
  const [isCustom, setIsCustom] = useState(false);

  const isValid = idea.trim().length >= 10;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    onSubmit({ idea: idea.trim(), style: isCustom ? (customStyle.trim() || style) : style });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ type: "spring", stiffness: 280, damping: 26 }}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#525870]" htmlFor="idea">
            Your Video Idea
          </label>
          <textarea
            id="idea"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="A cute cat running from a house to a field, meeting friends and playing together in Pixar style…"
            rows={4}
            className="w-full resize-none border border-[#1c1c2e] bg-[#08080f] px-4 py-3 text-sm text-white placeholder:text-[#2a2a3e] focus:border-[#f72585]/60 focus:outline-none focus:ring-1 focus:ring-[#f72585]/20 transition-all"
            style={{ borderRadius: 0 }}
          />
          <p className="text-xs text-[#3a3a5c]">
            {idea.length} chars{idea.length < 10 && idea.length > 0 ? " — need 10+" : ""}
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#525870]">Visual Style</label>
          <div className="flex flex-wrap gap-2">
            {STYLES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => { setStyle(s); setIsCustom(false); }}
                className={`border px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                  style === s && !isCustom
                    ? "border-[#f72585] bg-[#f72585]/10 text-[#f72585] shadow-[0_0_12px_rgba(247,37,133,0.25)]"
                    : "border-[#1c1c2e] bg-[#08080f] text-[#525870] hover:border-[#f72585]/40 hover:text-white"
                }`}
                style={{ borderRadius: 0 }}
              >
                {s.split(" ")[0]}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setIsCustom(true)}
              className={`border px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                isCustom
                  ? "border-[#4cc9f0] bg-[#4cc9f0]/10 text-[#4cc9f0] shadow-[0_0_12px_rgba(76,201,240,0.25)]"
                  : "border-[#1c1c2e] bg-[#08080f] text-[#525870] hover:border-[#4cc9f0]/40 hover:text-white"
              }`}
              style={{ borderRadius: 0 }}
            >
              Custom
            </button>
          </div>
          {isCustom && (
            <input
              type="text"
              value={customStyle}
              onChange={(e) => setCustomStyle(e.target.value)}
              placeholder="e.g. Dark fantasy, retro 80s neon…"
              className="w-full border border-[#1c1c2e] bg-[#08080f] px-4 py-2 text-sm text-white placeholder:text-[#2a2a3e] focus:border-[#4cc9f0]/60 focus:outline-none focus:ring-1 focus:ring-[#4cc9f0]/20"
              style={{ borderRadius: 0 }}
            />
          )}
        </div>

        <button
          type="submit"
          disabled={!isValid}
          className="group relative w-full overflow-hidden border border-[#f72585] bg-[#f72585] py-3.5 text-sm font-black uppercase tracking-[0.15em] text-white transition-all hover:bg-transparent hover:text-[#f72585] disabled:cursor-not-allowed disabled:border-[#1c1c2e] disabled:bg-[#1c1c2e] disabled:text-[#2a2a3e] disabled:shadow-none"
          style={{
            borderRadius: 0,
            boxShadow: isValid ? "0 0 24px rgba(247,37,133,0.4), inset 0 0 24px rgba(247,37,133,0.05)" : undefined,
          }}
        >
          <span className="flex items-center justify-center gap-2">
            <Zap className="h-4 w-4" />
            Build Scenes
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </button>
      </form>
    </motion.div>
  );
}
