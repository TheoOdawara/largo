import { isExpired } from '../access/expiry.ts';

/** O endereço das telas que abrem sem internet. */
export const offlineScreens = ['/', '/settings'];

/** As telas de quem está fora. Chegar a uma delas quer dizer que a sessão acabou. */
export const signedOutScreens = ['/login', '/setup'];

/** O endereço dos dados de uma tela, que o SvelteKit pede quando a pessoa chega a ela pelo menu. */
export function dataAddress(screen: string): string {
  return `${screen === '/' ? '' : screen}/__data.json`;
}

/** Diz se a cópia ainda pode ser aberta. A data é a do cabeçalho `Date` da resposta guardada. */
export function isUsable(date: string | null, now: Date): boolean {
  return date !== null && !isExpired(new Date(date), now);
}

/**
 * Lê a resposta do SvelteKit a um pedido de dados ou a um envio: se trouxe a tela inteira, se levou
 * à entrada porque a sessão acabou, ou nenhum dos dois.
 */
export function readAnswer(body: string): 'screen' | 'signed-out' | 'other' {
  // O que demora vem nas linhas seguintes.
  const answer = parseJson(body.split('\n', 1)[0] ?? '');

  if (answer?.type === 'redirect' && signedOutScreens.includes(answer.location ?? '')) {
    return 'signed-out';
  }
  const isWhole = answer?.nodes?.every((node) => node === null || node.type === 'data');
  return answer?.type === 'data' && isWhole ? 'screen' : 'other';
}

type Answer = { type?: string; location?: string; nodes?: ({ type: string } | null)[] };

function parseJson(text: string): Answer | undefined {
  try {
    return JSON.parse(text) as Answer;
  } catch {
    return undefined;
  }
}
