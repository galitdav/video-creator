"use client";

import { AnimatePresence } from "framer-motion";
import { usePipeline } from "@/hooks/usePipeline";
import { StageIndicator } from "./StageIndicator";
import { Stage1Idea } from "./Stage1Idea";
import { Stage2Scenes } from "./Stage2Scenes";
import { Stage3Prompts } from "./Stage3Prompts";
import { Stage4Export } from "./Stage4Export";

export function PipelineShell() {
  const {
    stage,
    scenes,
    imageRatio,
    project,
    startScenes,
    updateScene,
    addScene,
    removeScene,
    setImageRatio,
    computePrompts,
    advanceToVideo,
    goBack,
    reset,
  } = usePipeline();

  return (
    <div className="mx-auto w-full max-w-2xl space-y-8">
      <StageIndicator current={stage} />

      <AnimatePresence mode="wait">
        {stage === 1 && (
          <Stage1Idea key="stage-1" onSubmit={startScenes} />
        )}

        {stage === 2 && (
          <Stage2Scenes
            key="stage-2"
            scenes={scenes}
            imageRatio={imageRatio}
            onUpdateScene={updateScene}
            onAddScene={addScene}
            onRemoveScene={removeScene}
            onSetRatio={setImageRatio}
            onGenerate={computePrompts}
            onBack={goBack}
          />
        )}

        {stage === 3 && project && (
          <Stage3Prompts
            key="stage-3"
            scenes={project.scenes}
            onAdvance={advanceToVideo}
            onBack={goBack}
          />
        )}

        {stage === 4 && project && (
          <Stage4Export
            key="stage-4"
            project={project}
            onBack={goBack}
            onReset={reset}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
