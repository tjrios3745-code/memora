// 🔥 EXTRAI TEXTO DOS ARQUIVOS

export async function extractTextFromFile(file: File): Promise<string> {
  if (file.type === "application/pdf") {
    return extractFromPDF(file);
  }

  if (file.type.startsWith("text/")) {
    return file.text();
  }

  return "Não foi possível ler este tipo de arquivo.";
}


// 🔥 PDF (usando browser)
async function extractFromPDF(file: File): Promise<string> {
  const pdfjsLib = await import("pdfjs-dist");

  const arrayBuffer = await file.arrayBuffer();

  const pdf = await pdfjsLib.getDocument({
    data: arrayBuffer,
  }).promise;

  let text = "";

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();

    const strings = content.items.map((item: any) => item.str);
    text += strings.join(" ") + "\n";
  }

  return text;
}