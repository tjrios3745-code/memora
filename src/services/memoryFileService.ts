import { supabase } from "@/lib/supabase";
import { extractTextFromPDF } from "./pdfService";

export async function uploadMemoryFile({
  file,
  memoryId,
  userId,
}: {
  file: File;
  memoryId: string;
  userId: string;
}) {
  const filePath = `${userId}/${memoryId}/${file.name}`;

  // 📤 Upload
  const { error: uploadError } =
    await supabase.storage
      .from("memora-files")
      .upload(filePath, file);

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  let extractedText = "";

  // 🧠 Se for PDF → extrai texto
  if (file.type === "application/pdf") {
    try {
      extractedText =
        await extractTextFromPDF(file);
    } catch (err) {
      console.error("Erro ao ler PDF", err);
    }
  }

  // 💾 Salva no banco
  const { error: dbError } =
    await supabase.from("memory_files").insert({
      memory_id: memoryId,
      user_id: userId,
      file_name: file.name,
      file_type: file.type,
      file_size: file.size,
      storage_path: filePath,
      extracted_text: extractedText,
    });

  if (dbError) {
    throw new Error(dbError.message);
  }
}