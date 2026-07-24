import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { question, context } = await req.json();

    const completion =
      await openai.chat.completions.create({
        model: "gpt-4o-mini",
        temperature: 0.3,
        messages: [
          {
            role: "system",
            content:
              "Você é um assistente inteligente que responde usando as memórias do usuário.",
          },
          {
            role: "user",
            content: `
MEMÓRIAS:
${context}

PERGUNTA:
${question}
`,
          },
        ],
      });

    return NextResponse.json({
      answer:
        completion.choices[0]?.message
          ?.content || "Sem resposta",
    });
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      { error: "Erro IA" },
      { status: 500 }
    );
  }
}