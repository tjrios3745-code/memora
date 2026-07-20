import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

type DeleteAccountResponse = {
  success: boolean;
  error?: string;
};

export async function DELETE(
  request: Request
): Promise<NextResponse<DeleteAccountResponse>> {
  try {
    const supabaseUrl =
      process.env.NEXT_PUBLIC_SUPABASE_URL;

    const serviceRoleKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceRoleKey) {
      console.error(
        "Variáveis administrativas do Supabase não configuradas."
      );

      return NextResponse.json(
        {
          success: false,
          error:
            "O servidor não está configurado para excluir contas.",
        },
        {
          status: 500,
        }
      );
    }

    /*
     * O token do usuário autenticado deve ser enviado
     * no cabeçalho Authorization.
     */
    const authorization =
      request.headers.get("authorization");

    const accessToken =
      authorization?.startsWith("Bearer ")
        ? authorization.slice(7).trim()
        : "";

    if (!accessToken) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Sessão não encontrada. Entre novamente na sua conta.",
        },
        {
          status: 401,
        }
      );
    }

    /*
     * Cliente administrativo.
     * Essa chave nunca deve ser usada no navegador.
     */
    const adminClient = createClient(
      supabaseUrl,
      serviceRoleKey,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    /*
     * Valida o token no servidor e identifica o usuário.
     * getUser(token) consulta o servidor de autenticação,
     * sendo adequado para decisões de autorização.
     */
    const {
      data: userData,
      error: userError,
    } = await adminClient.auth.getUser(
      accessToken
    );

    const user = userData.user;

if (userError || !user) {
  console.error(
    "Falha ao validar usuário:",
    userError
  );

  const invalidApiKey =
    userError?.message
      ?.toLowerCase()
      .includes("invalid api key");

  return NextResponse.json(
    {
      success: false,
      error: invalidApiKey
        ? "A chave administrativa do Supabase está inválida ou pertence a outro projeto."
        : "Sua sessão expirou. Entre novamente antes de excluir a conta.",
    },
    {
      status: invalidApiKey ? 500 : 401,
    }
  );
}

    /*
     * Exclui primeiro os dados da aplicação.
     *
     * Mesmo que sua tabela possua ON DELETE CASCADE,
     * essa exclusão explícita deixa o fluxo previsível.
     */
    const {
      error: memoriesDeleteError,
    } = await adminClient
      .from("memories")
      .delete()
      .eq("user_id", user.id);

    if (memoriesDeleteError) {
      console.error(
        "Erro ao excluir memórias:",
        memoriesDeleteError
      );

      return NextResponse.json(
        {
          success: false,
          error:
            "Não foi possível remover as memórias da conta.",
        },
        {
          status: 500,
        }
      );
    }

    /*
     * Caso você crie futuramente uma tabela profiles,
     * poderá manter este bloco. Se a tabela ainda não
     * existe, deixe-o comentado.
     */

    /*
    const { error: profileDeleteError } =
      await adminClient
        .from("profiles")
        .delete()
        .eq("id", user.id);

    if (profileDeleteError) {
      console.error(
        "Erro ao excluir perfil:",
        profileDeleteError
      );

      return NextResponse.json(
        {
          success: false,
          error:
            "Não foi possível remover o perfil da conta.",
        },
        {
          status: 500,
        }
      );
    }
    */

    /*
     * Exclusão definitiva do usuário no Supabase Auth.
     * false indica que não será uma exclusão suave.
     */
    const {
      error: deleteUserError,
    } =
      await adminClient.auth.admin.deleteUser(
        user.id,
        false
      );

    if (deleteUserError) {
      console.error(
        "Erro ao excluir usuário do Auth:",
        deleteUserError
      );

      return NextResponse.json(
        {
          success: false,
          error:
            "Os dados foram removidos, mas não foi possível finalizar a exclusão da conta.",
        },
        {
          status: 500,
        }
      );
    }

    return NextResponse.json(
      {
        success: true,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "Erro inesperado ao excluir conta:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Ocorreu um erro inesperado ao excluir a conta.",
      },
      {
        status: 500,
      }
    );
  }
}