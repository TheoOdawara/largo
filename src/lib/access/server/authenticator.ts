import type { Factor } from '@supabase/supabase-js';
import { callAuth, type AuthClient } from './auth-client.ts';
import { drawQrCode } from './qr-code.ts';

const REFUSALS = ['mfa_verification_failed', 'mfa_challenge_expired'];

const dateFormat = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'short',
  timeZone: 'America/Sao_Paulo',
});

/** Escreve o dia do cadastro como "Ajustes" e o aplicativo autenticador o mostram. */
export function formatRegistration(date: Date): string {
  return dateFormat.format(date);
}

/** O que a tela mostra de um autenticador ainda não confirmado. */
export type Authenticator = ReturnType<typeof describeAuthenticator>;

export function describeAuthenticator(uri: string) {
  const key = new URL(uri).searchParams.get('secret') ?? '';
  return { uri, key, qrCode: drawQrCode(uri) };
}

/** O autenticador que vale: o confirmado mais novo. Uma troca interrompida pode deixar dois. */
export function currentAuthenticator(factors: Factor[]): Factor | undefined {
  return newestFirst(factors).find(({ status }) => status === 'verified');
}

/**
 * Confere o código do autenticador do usuário que entrou com a senha. Um código certo completa a
 * sessão e confirma o autenticador, se ele ainda estiver pendente.
 */
export async function verifyCode(auth: AuthClient, code: string): Promise<boolean> {
  const factors = await listAuthenticators(auth);
  const factor = currentAuthenticator(factors) ?? factors[0];
  return factor ? acceptsCode(auth, factor, code) : false;
}

/** Cria um autenticador pendente e devolve o endereço dele. O atual continua valendo. */
export async function startAuthenticatorChange(auth: AuthClient, now: Date): Promise<string> {
  const { data, error } = await callAuth(
    auth,
    // O Supabase não aceita dois autenticadores com o mesmo nome, e o do primeiro acesso não tem.
    auth.mfa.enroll({ factorType: 'totp', issuer: 'LARGO', friendlyName: now.toISOString() }),
  );
  if (error) throw error;

  // Com o mesmo nome, o aplicativo poderia gravar o novo por cima do antigo antes da hora.
  const uri = new URL(data.totp.uri);
  uri.pathname += encodeURIComponent(` (${formatRegistration(now)})`);
  return uri.href;
}

/**
 * Com o código certo do autenticador mais novo, remove os outros e encerra a sessão dos outros
 * aparelhos. Se o Supabase cair no meio, chamar de novo termina a troca.
 */
export async function finishAuthenticatorChange(auth: AuthClient, code: string): Promise<boolean> {
  const [newest, ...others] = await listAuthenticators(auth);
  if (!newest || !(await acceptsCode(auth, newest, code))) return false;

  for (const { id } of others) {
    const { error } = await callAuth(auth, auth.mfa.unenroll({ factorId: id }));
    if (error) throw error;
  }

  const { error } = await callAuth(auth, auth.signOut({ scope: 'others' }));
  if (error) throw error;
  return true;
}

/** Os autenticadores do usuário, confirmados ou não, do mais novo ao mais antigo. */
async function listAuthenticators(auth: AuthClient): Promise<Factor[]> {
  const { data, error } = await callAuth(auth, auth.mfa.listFactors());
  if (error) throw error;
  return newestFirst(data.all.filter(({ factor_type }) => factor_type === 'totp'));
}

function newestFirst(factors: Factor[]): Factor[] {
  return factors.toSorted((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
}

async function acceptsCode(auth: AuthClient, { id }: Factor, code: string): Promise<boolean> {
  const { error } = await callAuth(auth, auth.mfa.challengeAndVerify({ factorId: id, code }));
  if (error && !REFUSALS.includes(error.code ?? '')) throw error;
  return !error;
}
