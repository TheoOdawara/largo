import { ProblemError, type ProblemOptions } from '#lib/server/errors/problem.ts';

/** O banco recusou a conexão ou não respondeu a tempo. */
export class DatabaseUnavailableError extends ProblemError {
  constructor(options?: ProblemOptions) {
    super(
      {
        type: 'urn:largo:problem:database-unavailable',
        status: 503,
        code: 'database_unavailable',
        title: 'Banco fora do ar',
        detail: 'O banco não respondeu. Tente de novo em alguns instantes.',
      },
      options,
    );
  }
}
