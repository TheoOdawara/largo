import type { Handle, HandleServerError } from '@sveltejs/kit/hooks';
import {
  InternalError,
  InvalidRequestError,
  MethodNotAllowedError,
  NotFoundError,
} from '#lib/server/errors/http.ts';
import { ProblemError, rootCause } from '#lib/server/errors/problem.ts';

/** Na API, todo erro sai como application/problem+json. Nas telas, o SvelteKit mostra a página de erro. */
export const handle: Handle = async ({ event, resolve }) => {
  const response = await resolve(event);
  const { pathname } = event.url;
  if (response.status < 400 || !pathname.startsWith('/api/')) return response;

  const problem = event.locals.problem ?? problemFromStatus(response.status);
  const problemResponse = problem.toResponse(pathname);

  const allow = response.headers.get('allow');
  if (allow) problemResponse.headers.set('allow', allow);

  return problemResponse;
};

/** Transforma qualquer erro em ProblemError e registra no log os de servidor. */
export const handleError: HandleServerError = ({ kind, error, event }) => {
  const problem = kind === 'unknown' ? toProblem(error) : problemFromStatus(error.status);
  logServerProblem(problem);
  event.locals.problem = problem;

  return { status: problem.status, message: problem.detail };
};

function toProblem(error: unknown): ProblemError {
  return error instanceof ProblemError ? error : new InternalError({ cause: error });
}

/** O SvelteKit recusa alguns pedidos sozinho e informa só o status. */
function problemFromStatus(status: number): ProblemError {
  if (status === 404) return new NotFoundError();
  if (status === 405) return new MethodNotAllowedError();
  return status < 500 ? new InvalidRequestError() : new InternalError();
}

function logServerProblem(problem: ProblemError) {
  if (problem instanceof InternalError) console.error(problem.cause);
  else if (problem.status >= 500) console.error(`${problem.code}: ${rootCause(problem)}`);
}
