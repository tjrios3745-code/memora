import { supabase } from "@/lib/supabase";

type AskMemoraResponse = {
  answer: string;
};

type ErrorResponse = {
  error?: string;
};

export async function askMemora(
  message: string
): Promise<string> {
  const normalizedMessage = message.trim();

  if (!normalizedMessage) {
    throw new Error(
      "Digite uma pergunta para o Memora AI."
    );
  }

  const {
    data: sessionData,
    error: sessionError,
  } = await supabase.auth.getSession();

  const accessToken =
    sessionData.session?.access_token;

  if (sessionError || !accessToken) {
    throw new Error(
      "Sua sessão não foi encontrada. Entre novamente."
    );
  }

  const response = await fetch("/api/ai", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      message: normalizedMessage,
    }),
  });

  const result = (await response.json()) as
    | AskMemoraResponse
    | ErrorResponse;

  if (!response.ok) {
    throw new Error(
      "error" in result && result.error
        ? result.error
        : "Não foi possível consultar o Memora AI."
    );
  }

  if (
    !("answer" in result) ||
    !result.answer?.trim()
  ) {
    throw new Error(
      "O Memora AI não retornou uma resposta."
    );
  }

  return result.answer;
}