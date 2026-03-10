"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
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
          <label className="text-sm font-semibold text-text-muted" htmlFor="idea">
            Describe your video idea
          </label>
          <textarea
            id="idea"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="A cute cat running from a house to a field, meeting friends and playing together in Pixar style…"
            rows={4}
            className="w-full resize-none rounded-lg border border-border bg-surface-raised px-4 py-3 text-sm text-text-primary placeholder:text-text-muted/40 focus:border-[#e879f9]/60 focus:outline-none focus:ring-1 focus:ring-[#e879f9]/40 transition-colors"
          />
          <p className="text-xs text-text-muted">
            {idea.length} chars{idea.length < 10 && idea.length > 0 ? " — minimum 10" : ""}
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-text-muted">Visual style</label>
          <div className="flex flex-wrap gap-2">
            {STYLES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => { setStyle(s); setIsCustom(false); }}
                className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-all ${
                  style === s && !isCustom
                    ? "border-[#e879f9]/60 bg-gradient-to-br from-[#e879f9]/20 to-[#a855f7]/20 text-[#f0abfc] shadow-[0_0_12px_rgba(232,121,249,0.2)]"
                    : "border-border bg-surface-raised text-text-muted hover:border-[#e879f9]/30 hover:text-text-primary"
                }`}
              >
                {s.split(" ")[0]}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setIsCustom(true)}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-all ${
                isCustom
                  ? "border-[#e879f9]/60 bg-gradient-to-br from-[#e879f9]/20 to-[#a855f7]/20 text-[#f0abfc] shadow-[0_0_12px_rgba(232,121,249,0.2)]"
                  : "border-border bg-surface-raised text-text-muted hover:border-[#e879f9]/30 hover:text-text-primary"
              }`}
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
              className="w-full rounded-lg border border-border bg-surface-raised px-4 py-2 text-sm text-text-primary placeholder:text-text-muted/40 focus:border-[#e879f9]/60 focus:outline-none focus:ring-1 focus:ring-[#e879f9]/40"
            />
          )}
        </div>

        <Button
          type="submit"
          variant="gradient"
          disabled={!isValid}
          className="w-full"
        >
          <Sparkles className="mr-2 h-4 w-4" />
          Build Scenes
        </Button>
      </form>
    </motion.div>
  );
}
