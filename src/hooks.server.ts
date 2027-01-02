import { redirect, type RequestEvent } from '@sveltejs/kit';
import type { Handle, HandleServerError } from '@sveltejs/kit/hooks';
import { SUPABASE_SECRET_KEY, SUPABASE_URL } from '$app/env/private';
import { createAuthClient } from '#lib/access/server/auth-client.ts';
import { AuthUnavailableError } from '#lib/access/server/errors.ts';
import { checkSession, type Session } from '#lib/access/server/session.ts';
import { db } from '#lib/server/database/index.ts';
import {
  InternalError,
  InvalidRequestError,
  MethodNotAllowedError,
  NotFoundError,
  UnauthorizedError,
} from '#lib/server/errors/http.ts';
import { ProblemError, rootCause } from '#lib/server/errors/problem.ts';

/** A CSP fica no vite.config.ts, porque o SvelteKit a monta a cada página. */
const SECURITY_HEADERS = {
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': 'camera=(), geolocation=(), microphone=()',
  'cross-origin-opener-policy': 'same-origin',
};

/** As rotas que abrem sem sessão completa. Uma rota nova nasce bloqueada. */
const OPEN_ROUTES = new Set<string | null>([
  '/login',
  '/setup',
  '/offline',
  '/components',
  '/api/health',
]);

/** As rotas abertas que nem consultam a sessão, e por isso respondem com o login fora do ar. */
const PUBLIC_ROUTES = new Set<string | null>(['/offline', '/components', '/api/health']);

/** Na entrada, avisa que a conferência da sessão acabou de falhar. */
const UNAVAILABLE = 'unavailable';

export const handle: Handle = async ({ event, resolve }) => {
  const response = (await blockAccess(event)) ?? formatApiError(event, await resolve(event));
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) response.headers.set(name, value);
  if (!PUBLIC_ROUTES.has(event.route.id)) {
    response.headers.set('cache-control', 'private, no-store');
  }

  return response;
};

/**
 * Confere a sessão e barra quem não a tem completa: 401 na API, e a entrada no resto. Sem resposta
 * do Supabase, também leva à entrada, que mostra a falha e mantém a sessão.
 */
async function blockAccess(event: RequestEvent): Promise<Response | undefined> {
  if (PUBLIC_ROUTES.has(event.route.id)) return;

  event.locals.auth = createAuthClient({
    url: SUPABASE_URL,
    secretKey: SUPABASE_SECRET_KEY,
    ip: event.getClientAddress(),
    cookies: event.cookies,
  });
  const session = await readSession(event);
  event.locals.session = session;

  if (OPEN_ROUTES.has(event.route.id) || session.state === 'complete') return;

  const isUnknown = session.state === 'unknown';
  if (event.url.pathname.startsWith('/api/')) {
    const problem = isUnknown ? session.problem : new UnauthorizedError();
    return problem.toResponse(event.url.pathname);
  }

  redirect(303, isUnknown ? `/login?${UNAVAILABLE}` : '/login');
}

async function readSession({ locals, cookies, request, url }: RequestEvent): Promise<Session> {
  // A tela anterior já esperou pelo Supabase. Esta só mostra a falha, sem esperar de novo.
  if (request.method === 'GET' && url.pathname === '/login' && url.searchParams.has(UNAVAILABLE)) {
    return { state: 'unknown', problem: new AuthUnavailableError() };
  }

  try {
    return await checkSession({ auth: locals.auth, db, cookies, now: new Date() });
  } catch (error) {
    if (!(error instanceof ProblemError)) throw error;
    logServerProblem(error);
    return { state: 'unknown', problem: error };
  }
}

/** Na API, todo erro sai como application/problem+json. Nas telas, o SvelteKit mostra a página de erro. */
function formatApiError(event: RequestEvent, response: Response): Response {
  const { pathname } = event.url;
  if (response.status < 400 || !pathname.startsWith('/api/')) return response;

  const problem = event.locals.problem ?? problemFromStatus(response.status);
  const problemResponse = problem.toResponse(pathname);

  const allow = response.headers.get('allow');
  if (allow) problemResponse.headers.set('allow', allow);

  return problemResponse;
}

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
