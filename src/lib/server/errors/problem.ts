type ProblemDefinition = {
  status: number;
  code: string;
  title: string;
  detail: string;
  /** Só para um problema próprio do LARGO. Sem ele, vale o sentido do status HTTP. */
  type?: `urn:largo:problem:${string}`;
};

export type ProblemOptions = {
  /** Troca o texto padrão da classe. */
  detail?: string;
  /** Vai só para o log. */
  cause?: unknown;
};

/** Base de toda falha prevista, no formato da RFC 9457 (Problem Details). */
export abstract class ProblemError extends Error {
  readonly status: number;
  readonly code: string;
  readonly title: string;
  readonly detail: string;
  readonly type: string;

  constructor(
    definition: ProblemDefinition,
    { detail = definition.detail, cause }: ProblemOptions = {},
  ) {
    super(detail, { cause });
    this.name = new.target.name;
    this.status = definition.status;
    this.code = definition.code;
    this.title = definition.title;
    this.detail = detail;
    this.type = definition.type ?? 'about:blank';
  }

  /** O `instance` é o endereço do pedido, sem a busca, que pode trazer dado pessoal. */
  toResponse(instance: string) {
    const { type, title, status, detail, code } = this;

    return Response.json(
      { type, title, status, detail, instance, code },
      { status, headers: { 'content-type': 'application/problem+json' } },
    );
  }
}

/** A origem da falha em uma linha. A mensagem de rede fica de fora, porque traz o endereço do banco. */
export function rootCause(error: unknown): string {
  if (!(error instanceof Error)) return String(error);
  if (error.cause) return rootCause(error.cause);
  return 'code' in error ? String(error.code) : error.message;
}
