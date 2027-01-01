const INACTIVITY_DAYS = 30;

/** O prazo da sessão sem uso, na unidade do cookie. */
export const INACTIVITY_SECONDS = INACTIVITY_DAYS * 24 * 60 * 60;

/** Diz se a sessão passou do prazo sem uso. */
export function isExpired(lastUse: Date, now: Date): boolean {
  return now.getTime() - lastUse.getTime() > INACTIVITY_SECONDS * 1_000;
}
