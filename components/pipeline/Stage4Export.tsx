"use client";

import { motion } from "framer-motion";
import { Video, ArrowLeft, RotateCcw, Clapperboard, Copy, Check, Download } from "lucide-react";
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
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardAnim = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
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
      <div className="flex items-center gap-3">
        <Video className="h-3.5 w-3.5 text-[#4cc9f0]" />
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#525870]">
          4 video shots per scene — Kling, VEO, Sora, Seedance
        </p>
      </div>

      <motion.div className="space-y-4" variants={container} initial="hidden" animate="visible">
        {project.scenes.map((scene) => (
          <motion.div
            key={scene.index}
            variants={cardAnim}
            style={{ borderRadius: 0 }}
            className="overflow-hidden border border-[#1c1c2e] bg-[#08080f] transition-all hover:border-[#4cc9f0]/20"
          >
            <div className="flex items-center gap-3 border-b border-[#1c1c2e] bg-[#0d0d18] px-5 py-3">
              <Clapperboard className="h-3.5 w-3.5 text-[#4cc9f0]" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#4cc9f0]/50">
                {formatSceneIndex(scene.index)}
              </span>
              <span className="text-sm font-black uppercase tracking-wide text-white">{scene.title}</span>
            </div>

            <div className="grid grid-cols-1 gap-2 p-4 md:grid-cols-2">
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
              <div className="border-t border-[#1c1c2e] bg-[#0d0d18] px-5 py-3">
                <p className="text-xs text-[#525870]">
                  <span className="font-bold uppercase tracking-wider text-[#4cc9f0]/50">VO: </span>
                  <span className="italic">{scene.voiceover}</span>
                </p>
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Export strip */}
      <div
        style={{ borderRadius: 0 }}
        className="border border-[#f72585]/20 bg-[#08080f] p-4 space-y-3"
      >
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f72585]/60">Export</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { label: "Copy Images", key: "img-all", text: imageText, icon: <Copy className="h-3 w-3" /> },
            { label: "Copy Video", key: "vid-all", text: videoText, icon: <Copy className="h-3 w-3" /> },
          ].map(({ label, key, text, icon }) => (
            <button
              key={key}
              onClick={() => copy(text, key)}
              style={{ borderRadius: 0 }}
              className="flex items-center justify-center gap-1.5 border border-[#f72585]/25 bg-[#f72585]/5 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#f72585]/70 hover:border-[#f72585] hover:bg-[#f72585]/10 hover:text-[#f72585] hover:shadow-[0_0_12px_rgba(247,37,133,0.2)] transition-all"
            >
              {copiedKey === key ? <><Check className="h-3 w-3 text-[#39ff14]" /><span className="text-[#39ff14]">Copied!</span></> : <>{icon}{label}</>}
            </button>
          ))}
          {[
            { label: "Images .txt", file: "image-prompts.txt", text: imageText },
            { label: "Video .txt", file: "video-prompts.txt", text: videoText },
          ].map(({ label, file, text }) => (
            <button
              key={file}
              onClick={() => downloadFile(text, file)}
              style={{ borderRadius: 0 }}
              className="flex items-center justify-center gap-1.5 border border-[#4cc9f0]/25 bg-[#4cc9f0]/5 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#4cc9f0]/70 hover:border-[#4cc9f0] hover:bg-[#4cc9f0]/10 hover:text-[#4cc9f0] hover:shadow-[0_0_12px_rgba(76,201,240,0.2)] transition-all"
            >
              <Download className="h-3 w-3" /> {label}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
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
          onClick={onReset}
          style={{ borderRadius: 0 }}
          className="flex-1 flex items-center justify-center gap-2 border border-[#1c1c2e] bg-transparent py-3 text-xs font-bold uppercase tracking-widest text-[#525870] transition-all hover:border-[#ff4444]/30 hover:text-[#ff4444]"
        >
          <RotateCcw className="h-4 w-4" />
          Start Over
        </button>
      </div>
    </motion.div>
  );
}
