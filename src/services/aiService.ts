export async function askMemoraAI({
  question,
  context,
}: {
  question: string;
  context: string;
}) {
  const res = await fetch("/api/ai", {
    method: "POST",
    body: JSON.stringify({ question, context }),
  });

  const data = await res.json();

  return data.answer;
}