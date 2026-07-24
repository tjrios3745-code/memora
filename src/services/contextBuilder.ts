export function findRelevantSnippets(
  text: string,
  question: string,
  maxSnippets = 3
): string[] {
  if (!text) return [];

  const sentences = text.split(/[\n\.]/);

  const keywords = question
    .toLowerCase()
    .split(" ")
    .filter((w) => w.length > 3);

  const scored = sentences.map((sentence) => {
    let score = 0;

    for (const word of keywords) {
      if (sentence.toLowerCase().includes(word)) {
        score++;
      }
    }

    return { sentence, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, maxSnippets)
    .map((s) => s.sentence.trim())
    .filter(Boolean);
}