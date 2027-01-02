import { createServerClient } from '@supabase/ssr';
import type { Cookies } from '@sveltejs/kit';
import { isAuthRetryableFetchError, type AuthError } from '@supabase/supabase-js';
import { INACTIVITY_SECONDS } from '../expiry.ts';
import { AuthUnavailableError, TooManyAttemptsError } from './errors.ts';

/** O nome do cookie da sessão. Ele não depende do endereço do Supabase. */
export const SESSION_COOKIE = 'session';

const TIMEOUT_MS = 5_000;

type AuthClientOptions = {
  url: string;
  secretKey: string;
  /** O endereço de quem fez o pedido. O Supabase conta as tentativas por ele. */
  ip: string;
  /** Sem eles, a sessão dura só este pedido. */
  cookies?: Cookies;
};

/** O login do Supabase ligado aos cookies de um pedido. Cada pedido cria o seu. */
export type AuthClient = ReturnType<typeof createAuthClient>;

/** Liga o servidor ao Supabase Auth. O conjunto das chamadas de um pedido tem 5 segundos. */
export function createAuthClient({ url, secretKey, ip, cookies }: AuthClientOptions) {
  const deadline = AbortSignal.timeout(TIMEOUT_MS);

  const { auth } = createServerClient(url, secretKey, {
    global: {
      headers: { 'Sb-Forwarded-For': ip },
      fetch: (input, init) => fetchBefore(deadline, input, init),
    },
    cookieOptions: { name: SESSION_COOKIE },
    cookies: {
      getAll: () => cookies?.getAll() ?? [],
      setAll(items) {
        // Depois do prazo, a resposta já saiu sem estes cookies.
        if (deadline.aborted) return;

        for (const { name, value, options } of items) {
          // A biblioteca pede 400 dias. O SvelteKit já põe HttpOnly, Secure e SameSite=Lax.
          const maxAge = options.maxAge === 0 ? 0 : INACTIVITY_SECONDS;
          cookies?.set(name, value, { path: '/', maxAge });
        }
      },
    },
  });

  return Object.assign(auth, { deadline });
}

async function fetchBefore(deadline: AbortSignal, input: RequestInfo | URL, init?: RequestInit) {
  const response = await fetch(input, { ...init, signal: deadline });

  // Com um 429 na renovação, a biblioteca apagaria a sessão. Como falha do serviço, ela a mantém.
  const url = input instanceof Request ? input.url : input.toString();
  const isRenewal = url.includes('grant_type=refresh_token');
  return isRenewal && response.status === 429 ? new Response(null, { status: 503 }) : response;
}

/**
 * Espera uma chamada ao Supabase Auth e devolve o que ele respondeu. Uma queda ou um limite
 * estourado vira exceção; uma recusa, como senha errada, volta em `error`.
 */
export async function callAuth<Result extends { error: AuthError | null }>(
  auth: AuthClient,
  call: PromiseLike<Result>,
): Promise<Result> {
  // Com o Supabase fora do ar, a biblioteca insiste por até 30 segundos.
  const result = await Promise.race([call, rejectOnAbort(auth.deadline)]);
  const { error } = result;

  if (error?.status === 429) throw new TooManyAttemptsError({ cause: error });
  if (error && (isAuthRetryableFetchError(error) || (error.status ?? 0) >= 500)) {
    throw new AuthUnavailableError({ cause: error });
  }

  return result;
}

function rejectOnAbort(signal: AbortSignal) {
  return new Promise<never>((_, reject) => {
    const fail = () =>
      reject(new AuthUnavailableError({ cause: new Error(`sem resposta em ${TIMEOUT_MS} ms`) }));
    if (signal.aborted) fail();
    else signal.addEventListener('abort', fail, { once: true });
  });
}
