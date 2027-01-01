import { callAuth, type AuthClient } from './auth-client.ts';

const REFUSALS = ['mfa_verification_failed', 'mfa_challenge_expired'];

/**
 * Confere o código do autenticador do usuário que entrou com a senha. Um código certo completa a
 * sessão e confirma o autenticador, se ele ainda estiver pendente.
 */
export async function verifyCode(auth: AuthClient, code: string): Promise<boolean> {
  const { data, error } = await callAuth(auth, auth.mfa.listFactors());
  if (error) throw error;

  const factor = data.totp[0] ?? data.all.find(({ factor_type }) => factor_type === 'totp');
  if (!factor) return false;

  const verified = await callAuth(auth, auth.mfa.challengeAndVerify({ factorId: factor.id, code }));
  if (verified.error && !REFUSALS.includes(verified.error.code ?? '')) throw verified.error;
  return !verified.error;
}
