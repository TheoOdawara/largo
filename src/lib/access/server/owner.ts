import { sql } from 'drizzle-orm';
import type { Database } from '#lib/server/database/create-database.ts';
import { DatabaseUnavailableError } from '#lib/server/database/errors.ts';
import { callAuth, type AuthClient } from './auth-client.ts';

/** Diz se a instância já tem um usuário com autenticador confirmado. */
export async function hasOwner(db: Database): Promise<boolean> {
  try {
    // Tabela interna do Supabase.
    const { rows } = await db.execute<{ has_owner: boolean }>(
      sql`select exists (select from auth.mfa_factors where status = 'verified') as has_owner`,
    );
    // Sem uma resposta clara, o primeiro acesso não pode abrir.
    if (typeof rows[0]?.has_owner !== 'boolean') throw new Error('resposta inesperada');
    return rows[0].has_owner;
  } catch (cause) {
    throw new DatabaseUnavailableError({ cause });
  }
}

type Account = { email: string; password: string };

/**
 * Cria a conta do dono, no lugar de uma incompleta, e devolve o endereço do autenticador, que vira
 * o QR code. Só pode ser chamada em uma instância sem dono.
 */
export async function createOwner(auth: AuthClient, account: Account): Promise<string> {
  const { data: existing, error: listError } = await callAuth(auth, auth.admin.listUsers());
  if (listError) throw listError;
  for (const { id } of existing.users) {
    const { error } = await callAuth(auth, auth.admin.deleteUser(id));
    if (error) throw error;
  }

  const created = await callAuth(auth, auth.admin.createUser({ ...account, email_confirm: true }));
  if (created.error) throw created.error;

  const signedIn = await callAuth(auth, auth.signInWithPassword(account));
  if (signedIn.error) throw signedIn.error;

  const enrolled = await callAuth(auth, auth.mfa.enroll({ factorType: 'totp', issuer: 'LARGO' }));
  if (enrolled.error) throw enrolled.error;

  return enrolled.data.totp.uri;
}
