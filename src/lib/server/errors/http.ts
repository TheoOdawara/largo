import { ProblemError, type ProblemOptions } from './problem.ts';

/** O pedido chegou com dados que o servidor não aceita. */
export class InvalidRequestError extends ProblemError {
  constructor(options?: ProblemOptions) {
    super(
      {
        status: 400,
        code: 'invalid_request',
        title: 'Pedido inválido',
        detail: 'Confira os dados enviados.',
      },
      options,
    );
  }
}

/** O pedido exige uma sessão completa. */
export class UnauthorizedError extends ProblemError {
  constructor(options?: ProblemOptions) {
    super(
      {
        status: 401,
        code: 'unauthorized',
        title: 'Sem acesso',
        detail: 'Entre no LARGO para continuar.',
      },
      options,
    );
  }
}

/** O endereço ou o registro pedido não existe. */
export class NotFoundError extends ProblemError {
  constructor(options?: ProblemOptions) {
    super(
      {
        status: 404,
        code: 'not_found',
        title: 'Não encontrado',
        detail: 'Este endereço não existe.',
      },
      options,
    );
  }
}

/** O endereço existe, mas não aceita o método HTTP. */
export class MethodNotAllowedError extends ProblemError {
  constructor(options?: ProblemOptions) {
    super(
      {
        status: 405,
        code: 'method_not_allowed',
        title: 'Método não permitido',
        detail: 'Este endereço não aceita esse método HTTP.',
      },
      options,
    );
  }
}

/** Uma falha que o código não previu. A original fica na causa. */
export class InternalError extends ProblemError {
  constructor(options?: ProblemOptions) {
    super(
      {
        status: 500,
        code: 'internal_error',
        title: 'Erro interno',
        detail: 'Algo deu errado. Tente de novo em alguns instantes.',
      },
      options,
    );
  }
}
