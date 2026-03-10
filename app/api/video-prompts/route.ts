import { NextRequest, NextResponse } from "next/server";
import { VideoIdeaSchema, SceneSchema } from "@/lib/validators";
import { generateVideoPrompts } from "@/lib/claude";
import { z } from "zod";

const BodySchema = z.object({
  idea: VideoIdeaSchema,
  scenes: z.array(SceneSchema),
});

export async function POST(req: NextRequest) {
  const apiKey = req.headers.get("x-api-key");
  if (!apiKey) {
    return NextResponse.json({ error: "API key required" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = BodySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const result = await generateVideoPrompts(apiKey, parsed.data.idea, parsed.data.scenes);
    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
