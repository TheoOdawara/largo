import { redirect } from '@sveltejs/kit';
import { callAuth } from '#lib/access/server/auth-client.ts';
import { UnauthorizedError } from '#lib/server/errors/http.ts';
import type { Actions, PageServerLoad } from './$types';

const dateFormat = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'short',
  timeZone: 'America/Sao_Paulo',
});

export const load: PageServerLoad = ({ locals: { session } }) => {
  if (session.state !== 'complete') throw new UnauthorizedError();

  return {
    email: session.email,
    authenticatorSince: dateFormat.format(session.authenticatorSince),
  };
};

export const actions: Actions = {
  async signOut({ locals: { auth } }) {
    const { error } = await callAuth(auth, auth.signOut({ scope: 'local' }));
    if (error) throw error;

    redirect(303, '/login');
  },
};
