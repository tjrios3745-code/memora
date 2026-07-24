import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const question: string = body?.question;
    const context: string = body?.context || "";

    if (!question || question.trim().length === 0) {
      return NextResponse.json(
        { error: "Pergunta não informada" },
        { status: 400 }
      );
    }

    // 🧠 PROMPT INTELIGENTE
    const prompt = `
Você é o Memora AI, um assistente pessoal inteligente.

Sua função é ajudar o usuário a encontrar informações dentro das memórias dele.

REGRAS IMPORTANTES:
- Use SOMENTE as informações fornecidas no contexto
- NÃO invente nada
- Se não encontrar, diga claramente: "Não encontrei isso nas suas memórias"
- Responda de forma clara, organizada e útil
- Use listas quando fizer sentido
- Cite a memória quando possível (ex: "Memória 2")

COMPORTAMENTO:
- Seja direto
- Seja confiável
- Pense como um assistente pessoal

========================
CONTEXTO (MEMÓRIAS + ARQUIVOS + HISTÓRICO):
${context || "Nenhuma memória disponível"}
========================

PERGUNTA DO USUÁRIO:
${question}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.2,
      max_tokens: 800,
      messages: [
        {
          role: "system",
          content:
            "Você é um assistente extremamente útil, direto, confiável e organizado.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const answer =
      completion.choices?.[0]?.message?.content ||
      "Não consegui gerar uma resposta.";

    return NextResponse.json({
      answer,
    });

  } catch (error: any) {
    console.error("🔥 ERRO NA IA:", error);

    return NextResponse.json(
      {
        error: "Erro ao processar IA",
        details: error?.message || null,
      },
      { status: 500 }
    );
  }
}