import { z } from 'zod';

const PASSWORD_LENGTH = 'A senha precisa ter de 12 a 72 caracteres.';

const email = z
  .string()
  .trim()
  .pipe(z.email({ error: 'Digite um e-mail válido.' }));

const newPassword = z
  .string({ error: PASSWORD_LENGTH })
  .min(12, { error: PASSWORD_LENGTH })
  // O Supabase conta bytes, e uma letra com acento ocupa dois.
  .refine((password) => new TextEncoder().encode(password).length <= 72, {
    error: PASSWORD_LENGTH,
  });

const WRONG_CODE = 'Código incorreto ou vencido. Digite o que aparece agora.';
const WRONG_SETUP_CODE = 'Código de instalação incorreto.';

const code = z
  .string({ error: WRONG_CODE })
  .transform((value) => value.replaceAll(/\s/g, ''))
  .pipe(z.string().regex(/^\d{6}$/, { error: WRONG_CODE }));

const typedPassword = z.string({ error: 'Digite a senha.' }).min(1, { error: 'Digite a senha.' });

/** O primeiro passo da entrada. */
export const passwordForm = z.object({ email, password: typedPassword });

/** O segundo passo da entrada. */
export const codeForm = z.object({ code });

/** O primeiro passo do primeiro acesso. */
export const accountForm = z.object({
  setupCode: z.string().trim().min(1, { error: WRONG_SETUP_CODE }),
  email,
  password: newPassword,
});

/** A troca da senha. */
export const passwordChangeForm = z.object({ currentPassword: typedPassword, newPassword });

/** O primeiro passo da troca do autenticador. */
export const authenticatorChangeForm = z.object({ password: typedPassword });

/**
 * O segundo passo do primeiro acesso e da troca do autenticador. O endereço do QR code volta, para
 * a tela o mostrar de novo.
 */
export const authenticatorForm = z.object({
  code,
  uri: z.string().max(500).startsWith('otpauth://totp/'),
});

/** A mensagem de cada campo recusado. */
export type FieldErrors = Partial<
  Record<'setupCode' | 'email' | 'password' | 'currentPassword' | 'newPassword' | 'code', string>
>;

/** A primeira mensagem de cada campo recusado. */
export function fieldErrors(error: z.ZodError): FieldErrors {
  const messages = error.issues.map(({ path, message }) => [path[0], message]);
  return Object.fromEntries(messages.reverse()) as FieldErrors;
}

/** O código do autenticador tem o formato certo, mas o Supabase o recusou. */
export const wrongCode: FieldErrors = { code: WRONG_CODE };

/** O código de instalação não é o desta instância. */
export const wrongSetupCode: FieldErrors = { setupCode: WRONG_SETUP_CODE };

/** A senha pedida antes de trocar o autenticador não é a da conta. */
export const wrongPassword: FieldErrors = { password: 'Senha incorreta.' };

/** A senha atual, pedida para trocar a senha, não é a da conta. */
export const wrongCurrentPassword: FieldErrors = { currentPassword: 'Senha atual incorreta.' };

/** A senha nova é a que a conta já tem. */
export const samePassword: FieldErrors = {
  newPassword: 'A senha nova precisa ser diferente da atual.',
};
