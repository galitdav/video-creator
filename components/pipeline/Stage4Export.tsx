"use client";

import { motion } from "framer-motion";
import { Video, ArrowLeft, RotateCcw, Clapperboard, Copy, Check, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PromptCard } from "@/components/shared/PromptCard";
import { useClipboard } from "@/hooks/useClipboard";
import type { VideoProject } from "@/lib/validators";
import { formatSceneIndex } from "@/lib/utils";

interface Stage4ExportProps {
  project: VideoProject;
  onBack: () => void;
  onReset: () => void;
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardAnim = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease: "easeOut" } },
};

function buildText(project: VideoProject, type: "image" | "video"): string {
  return project.scenes
    .map((s) => {
      const prompts = type === "image" ? s.imagePrompts : s.videoPrompts;
      const label = type === "image" ? "IMG" : "VID";
      return `=== Scene ${s.index}: ${s.title} ===\n` +
        prompts.map((p, i) => `[${label} ${i + 1}] ${p}`).join("\n");
    })
    .join("\n\n");
}

function downloadFile(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function Stage4Export({ project, onBack, onReset }: Stage4ExportProps) {
  const { copiedKey, copy } = useClipboard();
  const videoText = buildText(project, "video");
  const imageText = buildText(project, "image");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ type: "spring", stiffness: 280, damping: 26 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center gap-2">
        <Video className="h-4 w-4 text-[#e879f9]" />
        <p className="text-sm text-text-muted">
          4 video shot prompts per scene — for Kling, VEO, Sora, or Seedance.
        </p>
      </div>

      {/* Video prompt cards per scene */}
      <motion.div className="space-y-6" variants={container} initial="hidden" animate="visible">
        {project.scenes.map((scene) => (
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
              {scene.videoPrompts.map((prompt, i) => (
                <PromptCard
                  key={i}
                  prompt={prompt}
                  index={i}
                  sceneIndex={scene.index}
                  type="video"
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

      {/* Export strip */}
      <div className="rounded-lg border border-[#2e1e47] bg-surface p-4 space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest text-text-muted/70">Export</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <button
            onClick={() => copy(imageText, "img-all")}
            className="flex items-center justify-center gap-1.5 rounded-md border border-border bg-surface-raised px-3 py-2 text-xs font-semibold text-text-muted hover:border-[#e879f9]/40 hover:text-[#e879f9] transition-all"
          >
            {copiedKey === "img-all" ? <><Check className="h-3 w-3 text-success" /> Copied</> : <><Copy className="h-3 w-3" /> Copy Images</>}
          </button>
          <button
            onClick={() => copy(videoText, "vid-all")}
            className="flex items-center justify-center gap-1.5 rounded-md border border-border bg-surface-raised px-3 py-2 text-xs font-semibold text-text-muted hover:border-[#e879f9]/40 hover:text-[#e879f9] transition-all"
          >
            {copiedKey === "vid-all" ? <><Check className="h-3 w-3 text-success" /> Copied</> : <><Copy className="h-3 w-3" /> Copy Video</>}
          </button>
          <button
            onClick={() => downloadFile(imageText, "image-prompts.txt")}
            className="flex items-center justify-center gap-1.5 rounded-md border border-border bg-surface-raised px-3 py-2 text-xs font-semibold text-text-muted hover:border-[#e879f9]/40 hover:text-[#e879f9] transition-all"
          >
            <Download className="h-3 w-3" /> Images .txt
          </button>
          <button
            onClick={() => downloadFile(videoText, "video-prompts.txt")}
            className="flex items-center justify-center gap-1.5 rounded-md border border-border bg-surface-raised px-3 py-2 text-xs font-semibold text-text-muted hover:border-[#e879f9]/40 hover:text-[#e879f9] transition-all"
          >
            <Download className="h-3 w-3" /> Video .txt
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Images
        </Button>
        <Button
          variant="ghost"
          onClick={onReset}
          className="flex-1 border border-border text-text-muted hover:text-text-primary hover:border-[#e879f9]/30"
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Start Over
        </Button>
      </div>
    </motion.div>
  );
}
