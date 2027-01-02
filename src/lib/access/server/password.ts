import { samePassword, wrongCurrentPassword, type FieldErrors } from '../schema.ts';
import { callAuth, type AuthClient } from './auth-client.ts';

type Credentials = { email: string; password: string };

/**
 * Diz se a senha é a da conta. Para isso abre uma sessão e a encerra, e por isso recebe um
 * AuthClient sem cookies: com o do pedido, a sessão do dono seria trocada.
 */
export async function checkPassword(auth: AuthClient, credentials: Credentials): Promise<boolean> {
  const signedIn = await callAuth(auth, auth.signInWithPassword(credentials));
  if (signedIn.error?.code === 'invalid_credentials') return false;
  if (signedIn.error) throw signedIn.error;

  const signedOut = await callAuth(auth, auth.signOut({ scope: 'local' }));
  if (signedOut.error) throw signedOut.error;
  return true;
}

type PasswordChange = { currentPassword: string; newPassword: string };

/**
 * Troca a senha e devolve o erro do campo recusado, se houver. O Supabase confere a atual e encerra
 * a sessão dos outros aparelhos.
 */
export async function changePassword(
  auth: AuthClient,
  { currentPassword, newPassword }: PasswordChange,
): Promise<FieldErrors | undefined> {
  const { error } = await callAuth(
    auth,
    auth.updateUser({ password: newPassword, current_password: currentPassword }),
  );

  if (error?.code === 'current_password_invalid') return wrongCurrentPassword;
  if (error?.code === 'same_password') return samePassword;
  if (error) throw error;
}
