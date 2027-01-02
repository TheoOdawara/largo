import { ProblemError, type ProblemOptions } from '#lib/server/errors/problem.ts';

/** O Supabase Auth recusou a conexão, falhou ou não respondeu a tempo. */
export class AuthUnavailableError extends ProblemError {
  constructor(options?: ProblemOptions) {
    super(
      {
        type: 'urn:largo:problem:auth-unavailable',
        status: 503,
        code: 'auth_unavailable',
        title: 'Login fora do ar',
        detail: 'Não foi possível conferir seu acesso. Tente de novo em alguns instantes.',
      },
      options,
    );
  }
}

/** O endereço IP passou do limite de tentativas do Supabase Auth. */
export class TooManyAttemptsError extends ProblemError {
  constructor(options?: ProblemOptions) {
    super(
      {
        status: 429,
        code: 'too_many_attempts',
        title: 'Muitas tentativas',
        detail: 'Muitas tentativas. Espere alguns minutos e tente de novo.',
      },
      options,
    );
  }
}
