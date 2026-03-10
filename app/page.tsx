import { PipelineShell } from "@/components/pipeline/PipelineShell";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-12 md:py-20">
      <div className="mx-auto max-w-2xl space-y-10">
        {/* Header */}
        <div className="space-y-3 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e879f9]/25 bg-[#e879f9]/8 px-3.5 py-1 text-xs font-semibold tracking-widest text-[#e879f9] uppercase">
            ✦ AI Video Pipeline
          </div>
          <h1 className="gradient-text text-4xl font-extrabold tracking-tight md:text-5xl">
            Idea → Scenes → Prompts
          </h1>
          <p className="text-base text-text-muted">
            Describe your idea, build your scenes, get image prompts and video shot prompts instantly.
          </p>
        </div>

        {/* Pipeline */}
        <PipelineShell />
      </div>
    </main>
  );
}
