export async function generateMemoryAI(data: {
  content: string;
}) {
  const response = await fetch("/api/ai/memory", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const json = await response.json();

  if (!response.ok) {
    throw new Error(json.error || "Erro na IA");
  }

  return json;
}