import type { Scene } from "./validators";

// ── Style modifiers ────────────────────────────────────────────────────────

const STYLE_MOD: Record<string, string> = {
  "Pixar 3D Animation": "Pixar 3D animation style, expressive characters, vibrant colors, smooth CGI render",
  "Anime / Niji":       "anime illustration style, cel-shaded, vibrant colors, detailed linework",
  "Photorealistic":     "photorealistic, cinematic photography, 8K, natural lighting",
  "Watercolor illustration": "watercolor illustration, soft brushstrokes, artistic, delicate colors",
  "Studio Ghibli":      "Studio Ghibli art style, hand-drawn, painterly, warm and nostalgic",
};

function styleFor(style: string): string {
  return STYLE_MOD[style] ?? `${style} style`;
}

// ── Auto scene parser ──────────────────────────────────────────────────────

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function inferTitle(text: string, index: number, total: number): string {
  const t = text.toLowerCase();
  if (index === 0) return "The Opening";
  if (index === total - 1 && total > 2) return "The Finale";
  if (/run|sprint|rush|race|chase|escape|burst/.test(t)) return "The Chase";
  if (/meet|friend|reunion|greet|gather|join/.test(t)) return "The Meeting";
  if (/play|laugh|dance|jump|celebrate|tumble/.test(t)) return "The Celebration";
  if (/look|gaze|watch|discover|see|notice|spot/.test(t)) return "The Discovery";
  if (/house|home|room|window|door|inside/.test(t)) return "The Setting";
  if (/field|forest|nature|garden|outside|path|journey/.test(t)) return "The Journey";
  if (/fight|battle|struggle|conflict|challenge/.test(t)) return "The Conflict";
  if (/win|success|triumph|achieve|complete/.test(t)) return "The Victory";
  return `Scene ${index + 1}`;
}

export function parseIdeaToScenes(ideaText: string): Scene[] {
  const text = ideaText.trim();

  // Try splitting by ordered connectors (most specific first)
  const SPLITTERS = [
    /[.!?]+\s+/,
    /,\s*(?:and\s+then|then)\s+/i,
    /\s+and\s+then\s+/i,
    /\s+then\s+/i,
    /\s+after\s+(?:that|which)?\s+/i,
    /\s+next[,\s]+/i,
    /\s+finally[,\s]+/i,
  ];

  let segments: string[] = [];
  for (const splitter of SPLITTERS) {
    const parts = text.split(splitter).map((s) => s.trim()).filter((s) => s.length > 8);
    if (parts.length >= 2) { segments = parts; break; }
  }

  // Fallback: split by "and"
  if (segments.length < 2) {
    const andParts = text.split(/\s+and\s+/i).map((s) => s.trim()).filter((s) => s.length > 8);
    segments = andParts.length >= 2 ? andParts : [text];
  }

  // Ensure minimum 3, cap at 6
  while (segments.length < 3) segments.push("");
  const final = segments.slice(0, 6);

  return final.map((seg, i) => ({
    index: i + 1,
    title: inferTitle(seg, i, final.length),
    description: capitalize(seg),
    voiceover: "",
  }));
}

// ── Image Prompts ──────────────────────────────────────────────────────────

const IMAGE_SHOTS = [
  ["wide shot",   "wide establishing shot, full environment visible, epic scale"],
  ["close-up",    "close-up detail shot, shallow depth of field, soft rim lighting, emotional focus"],
  ["low angle",   "low angle shot looking up, dynamic composition, dramatic perspective"],
  ["atmospheric", "atmospheric wide shot, dreamy bokeh background, magical golden hour light"],
] as const;

export function generateImagePrompts(scene: Scene, style: string, ratio = "16:9"): string[] {
  const base = scene.description || scene.title;
  const mod = styleFor(style);
  return IMAGE_SHOTS.map(([, shotMod]) => `${base}, ${mod}, ${shotMod}, cinematic --ar ${ratio}`);
}

// ── Video Prompts ──────────────────────────────────────────────────────────

const VIDEO_SHOTS: [string, (d: string, m: string) => string][] = [
  ["push-in",   (d, m) => `Slow cinematic push-in toward the scene. ${d}. ${m}. Warm cinematic lighting. 8 seconds.`],
  ["tracking",  (d, m) => `Smooth tracking shot following the action. ${d}. ${m}. Natural lighting. 7 seconds.`],
  ["slow-mo",   (d, m) => `Slow motion capture of the key moment. ${d}. ${m}. Dramatic lighting. 6 seconds.`],
  ["pull-back", (d, m) => `Gradual wide pull-back reveal, establishing the full environment. ${d}. ${m}. 10 seconds.`],
];

export function generateVideoPrompts(scene: Scene, style: string): string[] {
  const base = scene.description || scene.title;
  const mod = styleFor(style);
  return VIDEO_SHOTS.map(([, template]) => template(base, mod));
}
