import { fail } from '@sveltejs/kit';
import { AuthUnavailableError, TooManyAttemptsError } from './errors.ts';

/** Uma queda ou um limite estourado vira mensagem no formulário, sem apagar o que foi digitado. */
export function failWithProblem(error: unknown) {
  if (error instanceof AuthUnavailableError || error instanceof TooManyAttemptsError) {
    return fail(error.status, { message: error.detail });
  }
  throw error;
}
