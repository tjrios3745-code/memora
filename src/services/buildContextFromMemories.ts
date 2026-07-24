import type { Memory } from "@/types/memory";
import { findRelevantSnippets } from "./contextBuilder";

export function buildContextFromMemories(
  memories: Memory[],
  question: string
): string {
  if (!memories?.length) {
    return `
Você é o Memora AI.

Não há memórias disponíveis.
Informe ao usuário que não encontrou informações.
`;
  }

  return `
Você é o Memora AI, um assistente pessoal inteligente.

REGRAS:
- Use SOMENTE os dados fornecidos
- NÃO invente informações
- Sempre cite a fonte (Memória X ou nome do arquivo)
- Se usar arquivo, MOSTRE o trecho utilizado
- Se não encontrar, diga claramente
- Seja claro e organizado

==============================

${memories
  .map((memory, index) => {
    // 🔥 PROTEÇÃO (evita erro se files não existir)
    const files = memory.files || [];

    const fileSnippets = files
      .map((file: any) => {
        if (!file?.extracted_text) return "";

        const snippets = findRelevantSnippets(
          file.extracted_text,
          question
        );

        if (!snippets.length) return "";

        return `
📎 Arquivo: ${file.file_name}

Trechos relevantes:
${snippets
  .map((s: string) => `- "${s.trim()}"`)
  .join("\n")}
`;
      })
      .filter(Boolean) // 🔥 remove vazios
      .join("\n");

    return `
📌 MEMÓRIA ${index + 1}

📝 Título:
${memory.title || "Sem título"}

📄 Resumo:
${memory.summary || "Não informado"}

📚 Conteúdo:
${memory.content || "Não informado"}

${fileSnippets || "📎 Nenhum trecho relevante encontrado"}

-----------------------
`;
  })
  .join("\n")}

==============================
`;
}