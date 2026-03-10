"use client";

import { useState, useCallback } from "react";
import type { VideoIdea, Scene, SceneWithPrompts, VideoProject } from "@/lib/validators";
import { parseIdeaToScenes, generateImagePrompts, generateVideoPrompts } from "@/lib/generators";

export type Stage = 1 | 2 | 3 | 4;

interface PipelineState {
  stage: Stage;
  idea: VideoIdea | null;
  scenes: Scene[];
  imageRatio: string;
  project: VideoProject | null;
}

const INITIAL_STATE: PipelineState = {
  stage: 1,
  idea: null,
  scenes: [],
  imageRatio: "16:9",
  project: null,
};

export function usePipeline() {
  const [state, setState] = useState<PipelineState>(INITIAL_STATE);

  // Stage 1 → 2: auto-parse idea into scenes
  const startScenes = useCallback((idea: VideoIdea) => {
    setState((s) => ({
      ...s,
      stage: 2,
      idea,
      scenes: parseIdeaToScenes(idea.idea),
      project: null,
    }));
  }, []);

  const updateScene = useCallback((index: number, updates: Partial<Scene>) => {
    setState((s) => ({
      ...s,
      scenes: s.scenes.map((sc) => (sc.index === index ? { ...sc, ...updates } : sc)),
    }));
  }, []);

  const addScene = useCallback(() => {
    setState((s) => {
      const next = s.scenes.length + 1;
      return { ...s, scenes: [...s.scenes, { index: next, title: `Scene ${next}`, description: "", voiceover: "" }] };
    });
  }, []);

  const removeScene = useCallback((index: number) => {
    setState((s) => {
      const reindexed = s.scenes
        .filter((sc) => sc.index !== index)
        .map((sc, i) => ({ ...sc, index: i + 1 }));
      return { ...s, scenes: reindexed };
    });
  }, []);

  const setImageRatio = useCallback((ratio: string) => {
    setState((s) => ({ ...s, imageRatio: ratio }));
  }, []);

  // Stage 2 → 3: compute both image + video prompts instantly, show images first
  const computePrompts = useCallback(() => {
    setState((s) => {
      if (!s.idea) return s;
      const scenesWithPrompts: SceneWithPrompts[] = s.scenes.map((scene) => ({
        ...scene,
        imagePrompts: generateImagePrompts(scene, s.idea!.style, s.imageRatio),
        videoPrompts: generateVideoPrompts(scene, s.idea!.style),
      }));
      const project: VideoProject = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        idea: s.idea,
        scenes: scenesWithPrompts,
      };
      return { ...s, stage: 3, project };
    });
  }, []);

  // Stage 3 → 4: video prompts already computed, just advance stage
  const advanceToVideo = useCallback(() => {
    setState((s) => ({ ...s, stage: 4 }));
  }, []);

  // Go back one stage — all data preserved
  const goBack = useCallback(() => {
    setState((s) => ({ ...s, stage: (Math.max(1, s.stage - 1) as Stage) }));
  }, []);

  const reset = useCallback(() => setState(INITIAL_STATE), []);

  return {
    ...state,
    startScenes,
    updateScene,
    addScene,
    removeScene,
    setImageRatio,
    computePrompts,
    advanceToVideo,
    goBack,
    reset,
  };
}
