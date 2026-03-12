import { PipelineShell } from "@/components/pipeline/PipelineShell";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="flex items-center justify-between border-b border-[#f72585]/20 px-6 py-4 md:px-12"
        style={{ boxShadow: "0 1px 0 rgba(247,37,133,0.08)" }}>
        <span className="text-sm font-black tracking-[0.15em] uppercase text-white">
          Video<span className="text-[#f72585]">Creator</span>
        </span>
        <div className="hidden items-center gap-8 text-xs font-bold uppercase tracking-widest text-[#525870] md:flex">
          <span className="hover:text-[#4cc9f0] cursor-default transition-colors">Idea</span>
          <span className="hover:text-[#4cc9f0] cursor-default transition-colors">Scenes</span>
          <span className="hover:text-[#4cc9f0] cursor-default transition-colors">Prompts</span>
          <span className="hover:text-[#4cc9f0] cursor-default transition-colors">Export</span>
        </div>
        <span className="badge-accent">AI Pipeline</span>
      </nav>

      {/* Hero */}
      <header className="relative overflow-hidden px-6 pt-16 pb-14 text-center md:px-12 md:pt-24 md:pb-20">
        {/* Background glow blobs */}
        <div className="pointer-events-none absolute -top-10 left-1/4 h-64 w-64 rounded-full bg-[#f72585] opacity-[0.06] blur-[80px]" />
        <div className="pointer-events-none absolute -bottom-10 right-1/4 h-64 w-64 rounded-full bg-[#4cc9f0] opacity-[0.06] blur-[80px]" />

        <div className="relative mx-auto max-w-4xl space-y-6">
          {/* Pre-label */}
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#f72585]" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#f72585]">
              3-Call AI Pipeline
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#f72585]" />
          </div>

          {/* Main headline */}
          <h1 className="text-5xl font-black leading-[1.05] tracking-tight text-white md:text-[5.5rem]">
            TURN ANY IDEA INTO
            <br />
            <span className="gradient-text">VIDEO PROMPTS</span>
          </h1>

          <p className="mx-auto max-w-lg text-sm font-medium text-[#525870] md:text-base">
            Describe your idea. Get scenes, Midjourney image prompts,
            and AI video shot prompts — instantly.
          </p>

          {/* Stats row */}
          <div className="flex items-center justify-center gap-8 pt-2">
            {[
              { val: "4–6", label: "Scenes" },
              { val: "4×", label: "Image Prompts" },
              { val: "4×", label: "Video Shots" },
            ].map(({ val, label }) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-black text-[#f72585]">{val}</div>
                <div className="text-xs font-semibold uppercase tracking-widest text-[#525870]">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Divider */}
      <div className="mx-auto max-w-2xl px-4">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#f72585]/40 to-transparent" />
      </div>

      {/* Pipeline */}
      <main className="px-4 pt-10 pb-16 md:px-6">
        <div className="mx-auto max-w-2xl">
          <PipelineShell />
        </div>
      </main>

      {/* Audio Tools Footer */}
      <footer className="px-4 pb-16 md:px-6">
        <div className="mx-auto max-w-2xl space-y-4">
          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#1c1c2e]" />
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#3a3a5c]">
              Add Audio
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#1c1c2e]" />
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-3 gap-3">
            <a
              href="https://suno.com/home"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-1.5 border border-[#f72585]/25 bg-[#f72585]/5 px-4 py-4 text-center transition-all hover:border-[#f72585] hover:bg-[#f72585]/10 hover:shadow-[0_0_20px_rgba(247,37,133,0.2)]"
              style={{ borderRadius: 0 }}
            >
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70 group-hover:text-[#f72585] transition-colors">
                Music Generation
              </span>
              <span className="text-base font-black uppercase tracking-wide text-white">
                Suno
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-white/50 group-hover:text-[#f72585] transition-colors">
                suno.com →
              </span>
            </a>

            <a
              href="https://www.producer.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-1.5 border border-[#4cc9f0]/25 bg-[#4cc9f0]/5 px-4 py-4 text-center transition-all hover:border-[#4cc9f0] hover:bg-[#4cc9f0]/10 hover:shadow-[0_0_20px_rgba(76,201,240,0.2)]"
              style={{ borderRadius: 0 }}
            >
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70 group-hover:text-[#4cc9f0] transition-colors">
                AI Music Studio
              </span>
              <span className="text-base font-black uppercase tracking-wide text-white">
                Producer.ai
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-white/50 group-hover:text-[#4cc9f0] transition-colors">
                producer.ai →
              </span>
            </a>

            <a
              href="https://elevenlabs.io/?utm_source=bing&utm_medium=cpc&utm_campaign=t1_brandsearch_brand_english&utm_id=569465378&utm_term=elevenlabs&utm_content=brand_-_brand&msclkid=88f76171b6041e22340508c37b82e742"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-1.5 border border-[#a855f7]/25 bg-[#a855f7]/5 px-4 py-4 text-center transition-all hover:border-[#a855f7] hover:bg-[#a855f7]/10 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]"
              style={{ borderRadius: 0 }}
            >
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70 group-hover:text-[#a855f7] transition-colors">
                AI Voiceover
              </span>
              <span className="text-base font-black uppercase tracking-wide text-white">
                ElevenLabs
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-white/50 group-hover:text-[#a855f7] transition-colors">
                elevenlabs.io →
              </span>
            </a>
          </div>
        </div>
      </footer>

      {/* Credits */}
      <div className="border-t border-[#1c1c2e] px-6 py-5 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3a3a5c]">
          Created by{" "}
          <span className="text-white/60">Galit David</span>
          {" "}—{" "}
          <a
            href="mailto:galitdav@gmail.com"
            className="text-[#f72585]/60 transition-colors hover:text-[#f72585]"
          >
            galitdav@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
}
