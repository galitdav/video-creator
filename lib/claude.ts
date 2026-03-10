import Anthropic from "@anthropic-ai/sdk";
import {
  ScenesResponseSchema,
  PromptsResponseSchema,
  type VideoIdea,
  type Scene,
} from "./validators";
import {
  buildAnalyzeSystemPrompt,
  buildAnalyzeUserPrompt,
  buildImagePromptsSystemPrompt,
  buildImagePromptsUserPrompt,
  buildVideoPromptsSystemPrompt,
  buildVideoPromptsUserPrompt,
} from "./prompts";

const MODEL = "claude-opus-4-6";

async function callClaude(apiKey: string, system: string, user: string, maxTokens = 4096): Promise<string> {
  const client = new Anthropic({ apiKey });
  const msg = await client.messages.create({
    model: MODEL,
    max_tokens: maxTokens,
    system,
    messages: [{ role: "user", content: user }],
  });

  const block = msg.content[0];
  if (block.type !== "text") throw new Error("Unexpected response type from Claude");

  return block.text.replace(/^```(?:json)?\n?/m, "").replace(/\n?```$/m, "").trim();
}

export async function analyzeIdea(apiKey: string, input: VideoIdea) {
  const raw = await callClaude(apiKey, buildAnalyzeSystemPrompt(), buildAnalyzeUserPrompt(input));
  try {
    return ScenesResponseSchema.parse(JSON.parse(raw));
  } catch {
    throw new Error("Malformed AI response");
  }
}

export async function generateImagePrompts(apiKey: string, idea: VideoIdea, scenes: Scene[]) {
  const raw = await callClaude(
    apiKey,
    buildImagePromptsSystemPrompt(),
    buildImagePromptsUserPrompt(idea, scenes),
    6000
  );
  try {
    return PromptsResponseSchema.parse(JSON.parse(raw));
  } catch {
    throw new Error("Malformed AI response");
  }
}

export async function generateVideoPrompts(apiKey: string, idea: VideoIdea, scenes: Scene[]) {
  const raw = await callClaude(
    apiKey,
    buildVideoPromptsSystemPrompt(),
    buildVideoPromptsUserPrompt(idea, scenes),
    6000
  );
  try {
    return PromptsResponseSchema.parse(JSON.parse(raw));
  } catch {
    throw new Error("Malformed AI response");
  }
}
