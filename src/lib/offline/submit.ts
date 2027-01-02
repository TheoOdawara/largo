import type { ActionResult, SubmitFunction } from '$app/forms';
import { showToast } from '../ui/feedback/toast.svelte.ts';

export const SUBMIT_OFFLINE = 'Sem conexão. Tente de novo quando a internet voltar.';

/** Diz se o envio não chegou ao servidor. Um erro que vem dele traz o endereço da ação. */
export function isUnsent(result: ActionResult): boolean {
  return result.type === 'error' && result.location === undefined;
}

/** Para o enhance de um formulário sem campos: sem internet, avisa e mantém a tela. */
export const warnWhenOffline: SubmitFunction = () => {
  return ({ result, update }) => {
    if (isUnsent(result)) showToast(SUBMIT_OFFLINE);
    else return update();
  };
};
