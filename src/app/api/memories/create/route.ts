import { NextResponse } from "next/server";
import OpenAI from "openai";
import { createClient } from "@supabase/supabase-js";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const { content, title, userId } = await req.json();

    if (!content || !userId) {
      return NextResponse.json({ error: "Dados inválidos" });
    }

    // 🧠 gerar embedding
    const embeddingRes = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: content,
    });

    const embedding = embeddingRes.data[0].embedding;

    // 💾 salvar no banco (entities)
    const { error } = await supabase.from("entities").insert({
      title,
      content,
      user_id: userId,
      entity_type: "note",
      embedding,
    });

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message });
  }
}