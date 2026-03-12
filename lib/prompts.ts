import type { VideoIdea, Scene } from "./validators";

// ── Call 1: Scene Analysis ─────────────────────────────────────────────────

export function buildAnalyzeSystemPrompt(): string {
  return `You are a film director and visual storyteller.
Break any video idea into 4–6 distinct, visually rich scenes.
Always respond with ONLY valid JSON — no markdown fences, no prose, no commentary.
Each scene must have a clear visual action, a short punchy title, and a warm narration line.
Think in shots: what does the camera see? What is happening? What does the audience feel?`;
}

export function buildAnalyzeUserPrompt(input: VideoIdea): string {
  return `Break this video idea into 4–6 scenes:

Idea: "${input.idea}"
Visual Style: ${input.style}

Return JSON with this exact shape:
{
  "scenes": [
    {
      "index": 1,
      "title": "Scene title",
      "description": "What the camera sees and what happens. 1–2 sentences.",
      "voiceover": "Narration line spoken over this scene."
    }
  ]
}`;
}

// ── Call 2: Midjourney Niji Image Prompts ─────────────────────────────────

export function buildImagePromptsSystemPrompt(): string {
  return `You are a professional Midjourney prompt engineer specializing in Niji 6 style.
For each scene, write exactly 4 distinct image prompts approaching the scene from different angles:
  Prompt 1: Wide establishing shot
  Prompt 2: Close-up / emotional detail
  Prompt 3: Alternative angle or POV
  Prompt 4: Atmospheric / mood shot
Every prompt must end with: --niji 6 --ar 16:9
Never use markdown fences. Return only valid JSON, no other text.`;
}

export function buildImagePromptsUserPrompt(idea: VideoIdea, scenes: Scene[]): string {
  const sceneList = scenes
    .map((s) => `Scene ${s.index} — "${s.title}": ${s.description}`)
    .join("\n");

  return `Generate 4 Midjourney Niji image prompts for each scene below.
Visual style: ${idea.style}
Original idea: "${idea.idea}"

Scenes:
${sceneList}

Return JSON with this exact shape:
{
  "scenes": [
    { "index": 1, "prompts": ["prompt1", "prompt2", "prompt3", "prompt4"] }
  ]
}`;
}

// ── Call 3: Video Shot Prompts ─────────────────────────────────────────────

export function buildVideoPromptsSystemPrompt(): string {
  return `You are a professional AI video director writing prompts for text-to-video tools (Kling, VEO, Sora, Seedance).
For each scene, write exactly 4 distinct video shot prompts.

Each prompt MUST follow this exact 4-block structure:

SCENE: [Location] | [Time of day] | [Lighting quality] | [Atmosphere] | [1–2 key environmental details]
CHARACTER: [Name/role] | [Brief physical description] | [Outfit: 3 key items] | [Facial expression] | [Posture]
ACTION: [0s] beat 1 — [Xs] beat 2 — [Xs] beat 3 — (up to 5 timestamped beats describing what happens in order)
AUDIO & STYLE: [Cinematic style reference] | [Music mood] | [2–3 ambient/foley sounds] | [How audio evolves]

Vary the 4 shots in camera approach:
  Shot 1: Camera movement shot (pan, push, orbit, track)
  Shot 2: Emotional close-up / character focus
  Shot 3: Slow motion or atmospheric effect
  Shot 4: Wide cinematic establishing motion

Never use markdown fences. Return only valid JSON, no other text.`;
}

export function buildVideoPromptsUserPrompt(idea: VideoIdea, scenes: Scene[]): string {
  const sceneList = scenes
    .map((s) => `Scene ${s.index} — "${s.title}": ${s.description}`)
    .join("\n");

  return `Generate 4 video shot prompts for each scene below.
Visual style: ${idea.style}
Original idea: "${idea.idea}"

Scenes:
${sceneList}

Each prompt must use this exact 4-block structure:
SCENE: location | time of day | lighting quality | atmosphere | 1–2 key environmental details
CHARACTER: name/role | brief physical description | outfit (3 key items) | facial expression | posture
ACTION: timestamped beats (3–5) describing what happens in order, e.g. [0s] opens door — [3s] steps into light — [6s] turns to camera
AUDIO & STYLE: cinematic style reference | music mood | 2–3 ambient/foley sounds | how audio evolves

Return JSON with this exact shape:
{
  "scenes": [
    { "index": 1, "prompts": ["prompt1", "prompt2", "prompt3", "prompt4"] }
  ]
}`;
}
