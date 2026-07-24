import { NextRequest, NextResponse } from "next/server";
import pdf from "pdf-parse";
import { OpenAI } from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    const buffer = Buffer.from(await file.arrayBuffer());

    let texto = "";

    // 📄 PDF
    if (file.type === "application/pdf") {
      const data = await pdf(buffer);
      texto = data.text;
    }

    // 📄 TXT
    if (file.type === "text/plain") {
      texto = buffer.toString("utf-8");
    }

    // 🧠 IA RESUMO
    const resposta = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Resuma o conteúdo de forma clara e curta.",
        },
        {
          role: "user",
          content: texto.slice(0, 5000),
        },
      ],
    });

    const resumo = resposta.choices[0].message.content;

    return NextResponse.json({
      texto,
      resumo,
    });

  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Erro ao processar" });
  }
}