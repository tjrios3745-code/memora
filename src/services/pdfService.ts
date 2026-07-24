import pdfParse from "pdf-parse";

export async function extractTextFromPDF(
  file: File
): Promise<string> {
  const buffer = Buffer.from(
    await file.arrayBuffer()
  );

  const data = await pdfParse(buffer);

  return data.text;
}