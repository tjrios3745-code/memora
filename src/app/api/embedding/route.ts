import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (!text) {
      return NextResponse.json(
        { error: "Texto não informado" },
        { status: 400 }
      );
    }

    const response = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: text,
    });

    return NextResponse.json({
      embedding: response.data[0].embedding,
    });

  } catch (error) {
    console.error("Erro embedding:", error);

    return NextResponse.json(
      { error: "Erro ao gerar embedding" },
      { status: 500 }
    );
  }
}