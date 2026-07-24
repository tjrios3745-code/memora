import path from "path";
import dotenv from "dotenv";

dotenv.config({
  path: path.resolve(process.cwd(), ".env.local"),
});

import { supabaseAdmin as supabase } from "../lib/supabaseAdmin";
import { generateEmbedding } from "../services/embeddingService";

async function fixEmbeddings() {
  console.log("🔍 Buscando memórias...");

  // 🔥 BUSCA TODAS
  const { data: memories, error } = await supabase
    .from("memories")
    .select("*");

  if (error) {
    console.error("❌ Erro ao buscar:", error);
    return;
  }

  if (!memories || memories.length === 0) {
    console.log("⚠️ Nenhuma memória encontrada.");
    return;
  }

  console.log(`📦 Total: ${memories.length}`);

  // 🔥 FILTRO REAL (FUNCIONA)
  const filtered = memories.filter((m) => {
    return m.embedding === null || m.embedding === undefined;
  });

  console.log(`🧠 Sem embedding: ${filtered.length}`);

  for (const memory of filtered) {
    try {
      console.log(`⚡ Processando: ${memory.title}`);

      const text = `
${memory.title || ""}
${memory.summary || ""}
${memory.content || ""}
      `.trim();

      const embedding = await generateEmbedding(text);

      await supabase
        .from("memories")
        .update({ embedding })
        .eq("id", memory.id);

      console.log(`✅ Atualizado: ${memory.id}`);
    } catch (err) {
      console.error(`❌ Erro: ${memory.id}`, err);
    }
  }

  console.log("🔥 FINALIZADO");
}

fixEmbeddings();