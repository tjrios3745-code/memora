import { NextResponse } from "next/server";
import OpenAI from "openai";
import { createClient } from "@supabase/supabase-js";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  const { message } = await req.json();

  // 1. gerar embedding
  const embeddingResponse = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: message,
  });

  const embedding = embeddingResponse.data[0].embedding;

  // 2. buscar memórias
  const { data: memories } = await supabase.rpc("match_entities", {
    query_embedding: embedding,
    match_threshold: 0.5,
    match_count: 5,
  });

  // 3. montar contexto
  const context = memories?.map((m: any) => m.content).join("\n");

  // 4. gerar resposta
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `Use essas memórias para responder:\n${context}`,
      },
      {
        role: "user",
        content: message,
      },
    ],
  });

  return NextResponse.json({
    reply: completion.choices[0].message.content,
  });
}