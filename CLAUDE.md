# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Product Overview

### Problem
Turning a raw video idea into production-ready prompts for AI image and video tools is slow and inconsistent. Creators waste hours manually writing Midjourney prompts and shot descriptions for every scene.

### Solution
A 4-stage AI pipeline that takes one sentence of an idea and outputs a complete, copy-paste-ready video production package: scene breakdown, narration, 4 Midjourney Niji image prompts per scene, and 4 AI video shot prompts per scene (Kling / VEO / Sora / Seedance). Three Claude API calls drive the full pipeline. No external tool APIs needed — all outputs are text prompts the user pastes manually.

### Target Users
Content creators, short-film makers, social media animators, and anyone using AI image/video tools who needs structured, production-ready prompts fast.

---

## Commands

```bash
npm install                        # Install all dependencies
npm run dev                        # Dev server at localhost:3000
npm run build                      # Production build
npm run lint                       # ESLint check
npx shadcn@latest add [component]  # Add a shadcn/ui component
```

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 14 (App Router) | Full-stack framework, SSR, API routes |
| TypeScript | 5.x | Type safety throughout |
| Tailwind CSS | 3.x | Utility-first styling |
| shadcn/ui | latest | UI primitives (Radix-based) |
| Framer Motion | 10.x | All transitions and animations |
| Anthropic SDK | latest (`@anthropic-ai/sdk`) | Claude API — 3 sequential calls per pipeline run |
| Zod | 3.x | Runtime validation of inputs and Claude JSON responses |

---

## File Structure

```
app/
  layout.tsx                   Root layout, fonts, global providers
  page.tsx                     Entry — renders <PipelineShell />
  globals.css                  Tailwind base + CSS custom properties
  api/
    analyze/route.ts           POST — Call 1: idea → scene breakdown
    image-prompts/route.ts     POST — Call 2: scenes → 4 Niji prompts each
    video-prompts/route.ts     POST — Call 3: scenes → 4 video prompts each

components/
  pipeline/
    PipelineShell.tsx          Owns all state; orchestrates stage rendering
    StageIndicator.tsx         Horizontal 4-step progress bar
    Stage1Idea.tsx             Idea textarea + style selector + submit
    Stage2Scenes.tsx           Scene cards with title, description, voiceover
    Stage3Prompts.tsx          Per-scene: image prompt cards + video prompt cards
    Stage4Export.tsx           Full export panel (copy all / download JSON)
  shared/
    SceneCard.tsx              Reusable scene display card
    PromptCard.tsx             Single prompt with copy button
    LoadingPulse.tsx           Animated loading indicator
    ErrorBanner.tsx            Inline error with retry button

lib/
  claude.ts                    Anthropic client singleton + 3 generator functions
  prompts.ts                   buildSystemPrompt and buildUserPrompt for all 3 calls
  validators.ts                Zod schemas for all data shapes
  utils.ts                     cn(), formatIndex(), truncate()

hooks/
  usePipeline.ts               Stage machine: stage, project, loading, error, actions
  useClipboard.ts              Copy-to-clipboard with "Copied!" transient feedback
```

---

## User Flow — Pipeline Stages

### Stage 1 — Idea Input
- `<textarea>` for the video idea (required, min 10 chars)
- Style selector dropdown: **Pixar** / **Anime** / **Realistic** / **Watercolor** / **Custom** (freetext)
- "Analyze My Idea" CTA — disabled until idea is non-empty
- On submit: form locks, `StageIndicator` advances, `LoadingPulse` fills the content area

### Stage 2 — Scene Breakdown
- **API Call 1** (`POST /api/analyze`) fires first: returns 4–6 scenes
- Each scene card shows: scene number, title, short visual description, voiceover line
- All fields are inline-editable before proceeding
- "Generate Prompts" button triggers Calls 2 and 3 simultaneously

### Stage 3 — Prompts
- **API Calls 2 + 3** (`POST /api/image-prompts` and `POST /api/video-prompts`) fire in parallel
- Each scene expands into a card with two tabs: **Image Prompts** (4 Midjourney Niji) and **Video Shots** (4 for Kling/VEO/Sora/Seedance)
- Every individual prompt has its own Copy button
- "Prepare Export" advances to Stage 4

### Stage 4 — Export
- Three tabs: **Full JSON** (entire `VideoProject`), **Image Prompts** (all Niji prompts grouped by scene), **Video Prompts** (all shot prompts grouped by scene)
- Each tab: Copy All button + Download button
- "Start Over" resets state and returns to Stage 1

---

## Component Specs

### TypeScript Interfaces — `lib/validators.ts`

```typescript
export interface VideoIdea {
  idea: string;           // Raw user input, 10–2000 chars
  style: string;          // 'pixar' | 'anime' | 'realistic' | 'watercolor' | string
}

export interface Scene {
  index: number;          // 1-based
  title: string;          // Short scene label, e.g. "The Great Escape"
  description: string;    // Visual action description, 1–3 sentences
  voiceover: string;      // Narration line for this scene
}

export interface SceneWithPrompts extends Scene {
  imagePrompts: string[]; // Exactly 4 Midjourney Niji prompts
  videoPrompts: string[]; // Exactly 4 video shot prompts
}

export interface VideoProject {
  id: string;             // crypto.randomUUID()
  createdAt: string;      // ISO 8601
  idea: VideoIdea;
  scenes: SceneWithPrompts[];
}
```

### Zod Schemas

```typescript
import { z } from 'zod';

export const VideoIdeaSchema = z.object({
  idea: z.string().min(10).max(2000),
  style: z.string().min(1),
});

export const SceneSchema = z.object({
  index: z.number(),
  title: z.string(),
  description: z.string(),
  voiceover: z.string(),
});

export const ScenesResponseSchema = z.object({
  scenes: z.array(SceneSchema).min(3).max(8),
});

export const PromptsResponseSchema = z.object({
  scenes: z.array(z.object({
    index: z.number(),
    prompts: z.array(z.string()).length(4),
  })),
});
```

### API Routes

**`app/api/analyze/route.ts`** — Call 1
```typescript
// Input: VideoIdea
// Output: { scenes: Scene[] }
// Calls: analyzeIdea(input)
```

**`app/api/image-prompts/route.ts`** — Call 2
```typescript
// Input: { idea: VideoIdea, scenes: Scene[] }
// Output: { scenes: [{ index, prompts: string[4] }] }
// Calls: generateImagePrompts(idea, scenes)
```

**`app/api/video-prompts/route.ts`** — Call 3
```typescript
// Input: { idea: VideoIdea, scenes: Scene[] }
// Output: { scenes: [{ index, prompts: string[4] }] }
// Calls: generateVideoPrompts(idea, scenes)
```

All routes follow the same pattern:
```typescript
export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = InputSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
  try {
    const result = await generatorFunction(parsed.data);
    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Generation failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
```

### Prompt Engineering — `lib/prompts.ts`

#### Call 1 — Scene Analysis

```typescript
export function buildAnalyzeSystemPrompt(): string {
  return `You are a film director and visual storyteller.
Break any video idea into 4–6 distinct, visually rich scenes.
Always respond with ONLY valid JSON — no markdown, no prose.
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
```

#### Call 2 — Midjourney Niji Image Prompts

```typescript
export function buildImagePromptsSystemPrompt(): string {
  return `You are a professional Midjourney prompt engineer specializing in Niji 6 style.
For each scene, write 4 distinct image prompts that approach the scene from different angles:
  Prompt 1: Wide establishing shot
  Prompt 2: Close-up / emotional detail
  Prompt 3: Alternative angle or POV
  Prompt 4: Atmospheric / mood shot
Always end each prompt with: --niji 6 --ar 16:9
Never use markdown. Return only valid JSON.`;
}

export function buildImagePromptsUserPrompt(idea: VideoIdea, scenes: Scene[]): string {
  const sceneList = scenes.map(s =>
    `Scene ${s.index} — "${s.title}": ${s.description}`
  ).join('\n');

  return `Generate 4 Midjourney Niji image prompts for each scene below.
Visual style: ${idea.style}
Original idea: "${idea.idea}"

Scenes:
${sceneList}

Return JSON:
{
  "scenes": [
    { "index": 1, "prompts": ["prompt1", "prompt2", "prompt3", "prompt4"] }
  ]
}`;
}
```

#### Call 3 — Video Shot Prompts

```typescript
export function buildVideoPromptsSystemPrompt(): string {
  return `You are a professional AI video director writing prompts for text-to-video tools (Kling, VEO, Sora, Seedance).
For each scene, write 4 distinct video shot prompts that vary in:
  Shot 1: Camera movement (pan, push, orbit, track)
  Shot 2: Emotional close-up / character focus
  Shot 3: Slow motion or time-effect shot
  Shot 4: Wide cinematic / establishing motion shot
Each prompt must include: subject action, camera movement, mood/lighting, style, duration in seconds (5–12s).
Never use markdown. Return only valid JSON.`;
}

export function buildVideoPromptsUserPrompt(idea: VideoIdea, scenes: Scene[]): string {
  const sceneList = scenes.map(s =>
    `Scene ${s.index} — "${s.title}": ${s.description}`
  ).join('\n');

  return `Generate 4 video shot prompts for each scene below.
Visual style: ${idea.style}
Original idea: "${idea.idea}"

Scenes:
${sceneList}

Return JSON:
{
  "scenes": [
    { "index": 1, "prompts": ["prompt1", "prompt2", "prompt3", "prompt4"] }
  ]
}`;
}
```

### `lib/claude.ts`

```typescript
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const MODEL = 'claude-opus-4-6';

async function callClaude(system: string, user: string, maxTokens = 4096): Promise<string> {
  const msg = await client.messages.create({
    model: MODEL,
    max_tokens: maxTokens,
    system,
    messages: [{ role: 'user', content: user }],
  });
  if (msg.content[0].type !== 'text') throw new Error('Unexpected response type');
  return msg.content[0].text;
}

export async function analyzeIdea(input: VideoIdea) {
  const raw = await callClaude(buildAnalyzeSystemPrompt(), buildAnalyzeUserPrompt(input));
  return ScenesResponseSchema.parse(JSON.parse(raw));
}

export async function generateImagePrompts(idea: VideoIdea, scenes: Scene[]) {
  const raw = await callClaude(buildImagePromptsSystemPrompt(), buildImagePromptsUserPrompt(idea, scenes));
  return PromptsResponseSchema.parse(JSON.parse(raw));
}

export async function generateVideoPrompts(idea: VideoIdea, scenes: Scene[]) {
  const raw = await callClaude(buildVideoPromptsSystemPrompt(), buildVideoPromptsUserPrompt(idea, scenes));
  return PromptsResponseSchema.parse(JSON.parse(raw));
}
```

### `hooks/usePipeline.ts` State Shape

```typescript
type Stage = 1 | 2 | 3 | 4;

interface PipelineState {
  stage: Stage;
  idea: VideoIdea | null;
  scenes: Scene[];                  // Set after Call 1
  project: VideoProject | null;     // Set after Calls 2+3 merge
  loadingCall: 1 | 2 | 3 | null;   // Which Claude call is in-flight
  error: string | null;
}

// Actions:
// setIdea(idea) → updates idea field
// analyzeIdea() → POST /api/analyze → sets scenes, advances to stage 2
// generatePrompts() → parallel POST /api/image-prompts + /api/video-prompts → merges into project, advances to stage 3
// advanceToExport() → stage 4
// reset() → clears all state, returns to stage 1
```

---

## Animation Spec (Framer Motion)

### Stage Transitions
- Wrap all stages in `<AnimatePresence mode="wait" />`
- Each stage: `initial={{ opacity: 0, y: 20 }}` → `animate={{ opacity: 1, y: 0 }}` → `exit={{ opacity: 0, y: -16 }}`
- Transition: `{ type: 'spring', stiffness: 280, damping: 26 }`

### StageIndicator
- Active step pill slides using `layoutId="active-step"` — Framer handles smooth movement
- Completed steps: animate to `{ opacity: 0.4, scale: 0.85 }`

### Scene Cards (Stage 2)
- Container: `variants={{ visible: { transition: { staggerChildren: 0.1 } } }}`
- Each card: `initial={{ opacity: 0, y: 16 }}` → `animate={{ opacity: 1, y: 0 }}`

### Prompt Cards (Stage 3)
- Stagger delay: `0.07s` per prompt card within each scene
- Each prompt card: `initial={{ opacity: 0, x: -10 }}` → `animate={{ opacity: 1, x: 0 }}`
- Tab switch (Image / Video): `AnimatePresence mode="wait"` with `duration: 0.15`

### Copy Button Feedback
- On copy success: `scale: [1, 1.2, 1]` with `duration: 0.25`, icon swaps to checkmark
- Reset back to copy icon after `1500ms`

### LoadingPulse
- Three dots, `opacity` keyframes `[0.3, 1, 0.3]`, stagger delay `0.2s` each
- Duration `1.4s`, `repeat: Infinity`, `ease: 'easeInOut'`

---

## Design System

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#080810` | Page background |
| `--surface` | `#10101C` | Card / panel background |
| `--surface-raised` | `#181828` | Elevated card, prompt blocks |
| `--border` | `#252538` | Subtle borders |
| `--accent` | `#8B7FFF` | Primary CTA, active step, hover |
| `--accent-dim` | `#5C52CC` | Accent background tints |
| `--text-primary` | `#EEEEFF` | Headings, main body |
| `--text-muted` | `#7A789A` | Labels, placeholders |
| `--success` | `#4ADE80` | Copy success state |
| `--error` | `#F87171` | Error states |

### Typography

| Role | Size | Weight | Font |
|---|---|---|---|
| Page title | `2rem` | 700 | Geist |
| Stage heading | `1.25rem` | 600 | Geist |
| Scene title | `1rem` | 600 | Geist |
| Body / description | `0.9375rem` | 400 | Geist |
| Prompt text | `0.875rem` | 400 | Geist Mono |
| Label / badge | `0.75rem` | 500 | Geist |

Load via `next/font/google`: `Geist` + `Geist_Mono`.

### shadcn/ui Components Used

`Button`, `Textarea`, `Select`, `SelectContent`, `SelectItem`, `SelectTrigger`, `SelectValue`, `Card`, `CardContent`, `CardHeader`, `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`, `Badge`, `Separator`, `Tooltip`, `TooltipContent`, `TooltipProvider`, `TooltipTrigger`, `Skeleton`

---

## API Spec

### `POST /api/analyze`
**Request:** `{ idea: string, style: string }`
**Response 200:** `{ scenes: Scene[] }`

### `POST /api/image-prompts`
**Request:** `{ idea: VideoIdea, scenes: Scene[] }`
**Response 200:** `{ scenes: [{ index: number, prompts: string[] }] }`

### `POST /api/video-prompts`
**Request:** `{ idea: VideoIdea, scenes: Scene[] }`
**Response 200:** `{ scenes: [{ index: number, prompts: string[] }] }`

### Error Codes

| Status | `error` value | Cause |
|---|---|---|
| `400` | `"Invalid input"` | Zod validation failure |
| `500` | `"Generation failed"` | Anthropic API error |
| `500` | `"Malformed AI response"` | Claude returned non-parseable JSON or failed Zod schema |

### Environment

```bash
# .env.local
ANTHROPIC_API_KEY=sk-ant-...
```

---

## Feature List

### Must Have (MVP)
- All 4 pipeline stages functional end-to-end
- Three sequential Claude calls (analyze → image prompts → video prompts)
- Inline editing of scenes before prompt generation
- 4 image prompts + 4 video prompts per scene
- Voiceover line per scene
- Individual prompt copy buttons
- Full export (copy all / download JSON)
- Error recovery with retry

### Should Have (v1.1)
- Style selector with 5 presets (Pixar, Anime, Realistic, Watercolor, Custom)
- Per-scene regenerate (re-roll a single scene's prompts without rerunning all)
- Save project to `localStorage` for session persistence
- Formatted export: one `.txt` file per scene, or one combined PDF brief

### Nice to Have (Future)
- Video tool selector (choose Kling vs Sora vs VEO — adjusts prompt format)
- Prompt history (last 5 projects)
- Share link (project serialized to URL)
- Storyboard grid view (image prompts displayed as placeholder frames)

---

## Error Handling

| Scenario | UX Response |
|---|---|
| Idea textarea empty on submit | Button stays disabled, no error shown |
| Network failure on any API call | `ErrorBanner`: "Connection failed — check your internet and retry." + Retry button |
| `ANTHROPIC_API_KEY` missing | `ErrorBanner`: "AI service unavailable." (never expose key errors to UI) |
| Anthropic rate limit (429) | `ErrorBanner`: "Generation limit reached. Wait a moment and retry." |
| Claude returns non-JSON | `ErrorBanner`: "AI returned an unexpected result. Please retry." |
| Zod schema mismatch on Claude response | Same as above; log diff to console in dev |
| Calls 2+3 fire in parallel and one fails | Show error for that branch only; keep the successful half, offer partial retry |
| Copy fails (clipboard API blocked) | Fallback: auto-select prompt text in the field, show toast "Select the text above to copy" |

---

## Acceptance Criteria

1. **Input gate**: "Analyze My Idea" button is disabled when the idea field has fewer than 10 characters.
2. **Scene count**: A successful Call 1 returns between 4 and 6 scenes.
3. **Prompt count**: Every scene has exactly 4 image prompts and exactly 4 video prompts.
4. **Niji suffix**: Every image prompt ends with `--niji 6 --ar 16:9`.
5. **Parallel calls**: Calls 2 and 3 fire simultaneously (verify in Network tab — overlapping pending times).
6. **Inline edit preserved**: Editing a scene's voiceover in Stage 2 is reflected in the Stage 4 export.
7. **Individual copy**: Clicking a single prompt's Copy button copies only that prompt, not all 4.
8. **Export validity**: Downloaded JSON is parseable by `JSON.parse()` and matches `VideoProject` shape.
9. **Error recovery**: When any API call returns an error, the Retry button re-fires only the failed call without resetting earlier stage results.
10. **Reset**: "Start Over" clears all state completely and the Stage 1 form is blank and focusable.

---

## Appendix — Canonical Claude JSON Output Shapes

### Call 1 — `/api/analyze` response

```json
{
  "scenes": [
    {
      "index": 1,
      "title": "The Longing Look",
      "description": "A cute orange tabby cat sits on a sunny windowsill, nose pressed to the glass, watching birds play in the garden. Warm afternoon light fills the room.",
      "voiceover": "Every afternoon, just after lunch, Mochi would sit by the window... and wonder."
    },
    {
      "index": 2,
      "title": "The Great Escape",
      "description": "The cat bursts through the cat flap, ears pinned back, all four paws leaving the ground as he launches into the garden.",
      "voiceover": "One day... he decided to find out for himself."
    },
    {
      "index": 3,
      "title": "Full Sprint",
      "description": "The cat races through tall golden grass, tongue lolling, wildflowers blurring past on both sides.",
      "voiceover": "The field was bigger than he imagined. And faster. And it smelled incredible."
    },
    {
      "index": 4,
      "title": "The Reunion",
      "description": "Three other cats — white, grey, and chubby orange — perk up from the grass as the running cat crests a hill.",
      "voiceover": "And then... he saw them."
    },
    {
      "index": 5,
      "title": "Playtime",
      "description": "All four cats tumble and chase through the meadow, batting at butterflies, rolling in the grass, tails held high.",
      "voiceover": "Some afternoons you don't need a plan. Just friends, a field, and all the time in the world."
    }
  ]
}
```

### Call 2 — `/api/image-prompts` response

```json
{
  "scenes": [
    {
      "index": 1,
      "prompts": [
        "cute orange tabby cat sitting on a sunny windowsill, nose pressed against glass, warm cozy living room behind him, golden afternoon light streaming in, birds visible outside, Pixar 3D animation style, expressive big eyes, soft fur detail --niji 6 --ar 16:9",
        "close-up of a cartoon cat face, wide curious amber eyes reflecting a green field outside, whiskers catching sunlight, Pixar movie still, photorealistic 3D render, soft rim lighting --niji 6 --ar 16:9",
        "exterior view through cottage window, small fluffy cat silhouette visible from outside, warm golden interior glow against cool blue garden light, storybook Pixar aesthetic --niji 6 --ar 16:9",
        "orange tabby cat pawprint on foggy glass window, cat sitting patiently, cozy kitchen background with hanging plants, soft watercolor-meets-3D Pixar style, warm tones --niji 6 --ar 16:9"
      ]
    }
  ]
}
```

### Call 3 — `/api/video-prompts` response

```json
{
  "scenes": [
    {
      "index": 1,
      "prompts": [
        "Slow push-in toward a cottage window. Inside, a small orange tabby cat presses his paw gently against the glass, watching birds in a sunlit garden. Warm golden interior, cool blue exterior. Pixar 3D animation style. Cinematic. 8 seconds.",
        "Close-up on a cartoon cat face. His huge amber eyes follow a butterfly outside the window. A slow blink. His tail flicks once. Pixar movie quality, soft fur, expressive micro-emotions. Static camera. 6 seconds.",
        "Slow motion: the cat's paw slides down the glass as a sigh escapes him. Sunbeam catches the condensation. Pixar style, dreamy, emotional. 5 seconds.",
        "Low angle looking up at a cat on a windowsill. Sunbeam sweeps across the room as a cloud passes. The cat shifts, leans forward, tail twitching with anticipation. Pixar cinematic lighting shift. 7 seconds."
      ]
    }
  ]
}
```
