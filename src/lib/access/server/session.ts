import { combineChunks, stringFromBase64URL } from '@supabase/ssr';
import type { Cookies } from '@sveltejs/kit';
import { sql } from 'drizzle-orm';
import { z } from 'zod';
import type { Database } from '#lib/server/database/create-database.ts';
import { DatabaseUnavailableError } from '#lib/server/database/errors.ts';
import type { ProblemError } from '#lib/server/errors/problem.ts';
import { isExpired } from '../expiry.ts';
import { callAuth, SESSION_COOKIE, type AuthClient } from './auth-client.ts';
import { currentAuthenticator } from './authenticator.ts';

/** O que se sabe de quem fez o pedido. Só a sessão completa vê os dados da instância. */
export type Session =
  | { state: 'complete'; email: string; authenticatorSince: Date }
  | { state: 'password-only' }
  | { state: 'none' }
  /** O login ou o banco não respondeu, e a sessão foi mantida. */
  | { state: 'unknown'; problem: ProblemError };

/** A biblioteca renova a sessão 90 segundos antes do fim. O prazo é conferido antes disso. */
const RENEWAL_MARGIN_SECONDS = 120;

const storedSession = z.object({ access_token: z.string(), expires_at: z.number() });
const tokenClaims = z.object({ session_id: z.uuid(), aal: z.string() });

type SessionSources = { auth: AuthClient; db: Database; cookies: Cookies; now: Date };

/** Confere no Supabase a sessão do cookie. Lança AuthUnavailableError ou DatabaseUnavailableError. */
export async function checkSession({ auth, db, cookies, now }: SessionSources): Promise<Session> {
  const stored = await readCookie(cookies);
  if (!stored) return { state: 'none' };

  const needsRenewal = stored.expires_at - RENEWAL_MARGIN_SECONDS < now.getTime() / 1_000;
  if (needsRenewal && (await hasExpired(db, stored.access_token, now))) {
    await callAuth(auth, auth.signOut({ scope: 'local' }));
    return { state: 'none' };
  }

  const { data: checked } = await callAuth(auth, auth.getUser());
  const { data: current } = await callAuth(auth, auth.getSession());
  if (!checked.user || !current.session) return { state: 'none' };

  // O getUser já provou que o token é do Supabase e que a sessão está aberta.
  if (readClaims(current.session.access_token)?.aal !== 'aal2') return { state: 'password-only' };

  const authenticator = currentAuthenticator(checked.user.factors ?? []);
  if (!authenticator) return { state: 'none' };

  return {
    state: 'complete',
    email: checked.user.email ?? '',
    authenticatorSince: new Date(authenticator.created_at),
  };
}

async function readCookie(cookies: Cookies) {
  const value = await combineChunks(SESSION_COOKIE, (name) => cookies.get(name));
  return parseJson(storedSession, value?.replace(/^base64-/, ''));
}

function readClaims(token: string) {
  return parseJson(tokenClaims, token.split('.')[1]);
}

/** Lê um JSON em base64url que veio do navegador. Um valor estragado vira undefined. */
function parseJson<Schema extends z.ZodType>(schema: Schema, encoded: string | undefined) {
  if (!encoded) return undefined;

  try {
    return schema.safeParse(JSON.parse(stringFromBase64URL(encoded))).data;
  } catch {
    return undefined;
  }
}

/** Uma sessão que o Supabase não conhece também conta como vencida. */
async function hasExpired(db: Database, accessToken: string, now: Date) {
  const claims = readClaims(accessToken);
  if (!claims) return true;

  // Tabela interna do Supabase. O refreshed_at fica vazio até a primeira renovação e não tem fuso.
  const query = sql<{ last_use: number }>`
    select extract(epoch from coalesce(refreshed_at at time zone 'utc', created_at))::float8
      as last_use
    from auth.sessions
    where id = ${claims.session_id}`;

  try {
    const { rows } = await db.execute<{ last_use: number }>(query);
    return !rows[0] || isExpired(new Date(rows[0].last_use * 1_000), now);
  } catch (cause) {
    throw new DatabaseUnavailableError({ cause });
  }
}
