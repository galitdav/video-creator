import { z } from "zod";

// ── Input ──────────────────────────────────────────────────────────────────

export const VideoIdeaSchema = z.object({
  idea: z.string().min(10, "Please describe your idea (at least 10 characters)").max(2000),
  style: z.string().min(1),
});

export type VideoIdea = z.infer<typeof VideoIdeaSchema>;

// ── Scene ─────────────────────────────────────────────────────────────────

export const SceneSchema = z.object({
  index: z.number(),
  title: z.string(),
  description: z.string(),
  voiceover: z.string(),
});

export type Scene = z.infer<typeof SceneSchema>;

// ── Claude response schemas ────────────────────────────────────────────────

export const ScenesResponseSchema = z.object({
  scenes: z.array(SceneSchema).min(3).max(8),
});

export const PromptsResponseSchema = z.object({
  scenes: z.array(
    z.object({
      index: z.number(),
      prompts: z.array(z.string()).length(4),
    })
  ),
});

export type PromptsResponse = z.infer<typeof PromptsResponseSchema>;

// ── Full project ───────────────────────────────────────────────────────────

export interface SceneWithPrompts extends Scene {
  imagePrompts: string[];
  videoPrompts: string[];
}

export interface VideoProject {
  id: string;
  createdAt: string;
  idea: VideoIdea;
  scenes: SceneWithPrompts[];
}
