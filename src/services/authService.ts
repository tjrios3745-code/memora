/**
 * ============================================================
 * MEMORA AI
 * Serviço de autenticação
 * Arquivo: src/services/authService.ts
 * Versão: Beta 0.2
 * ============================================================
 */

import { supabase } from "@/lib/supabase";

/**
 * Cria uma nova conta.
 */
export async function signUp(
  name: string,
  email: string,
  password: string
) {
  return await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
      },
    },
  });
}

/**
 * Realiza o login.
 */
export async function signIn(
  email: string,
  password: string
) {
  return await supabase.auth.signInWithPassword({
    email,
    password,
  });
}

/**
 * Encerra a sessão atual.
 */
export async function signOut() {
  return await supabase.auth.signOut();
}

/**
 * Retorna o usuário autenticado.
 */
export async function getUser() {
  return await supabase.auth.getUser();
}

/**
 * Altera a senha do usuário autenticado.
 */
export async function updatePassword(
  newPassword: string
) {
  return await supabase.auth.updateUser({
    password: newPassword,
  });
}

/**
 * Atualiza o nome salvo nos metadados do usuário.
 */
export async function updateUserName(
  name: string
) {
  return await supabase.auth.updateUser({
    data: {
      name,
    },
  });
}