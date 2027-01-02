<script lang="ts">
  import { applyAction, enhance } from '$app/forms';
  import { connection } from '#lib/offline/connection.svelte.ts';
  import { warnWhenOffline } from '#lib/offline/submit.ts';
  import Button from '#lib/ui/Button.svelte';
  import List from '#lib/ui/list/List.svelte';
  import ListRow from '#lib/ui/list/ListRow.svelte';
  import Panel from '#lib/ui/list/Panel.svelte';
  import PageHeader from '#lib/ui/PageHeader.svelte';
  import type { PageProps } from './$types';
  import AuthenticatorDialog from './AuthenticatorDialog.svelte';
  import PasswordDialog from './PasswordDialog.svelte';
  import SignOutAllDialog from './SignOutAllDialog.svelte';

  let { data, form }: PageProps = $props();

  /** Ao fechar um diálogo, os erros e a chave do autenticador saem da página. */
  const clearForm = () => applyAction({ type: 'failure', status: 200, location: location.href });
</script>

<svelte:head>
  <title>Ajustes · LARGO</title>
</svelte:head>

<PageHeader title="Ajustes" offline={connection.offline} />
<div>
  <Panel title="Acesso">
    <List>
      <ListRow title="E-mail" origin={data.email} />
      <ListRow title="Senha" origin="••••••••••••">
        {#snippet action()}
          <Button
            variant="quiet"
            commandfor="password"
            command="show-modal"
            aria-label="Trocar a senha"
            disabled={connection.offline}
          >
            Trocar
          </Button>
        {/snippet}
      </ListRow>
      <ListRow title="Autenticador" origin="Cadastrado em {data.authenticatorSince}">
        {#snippet action()}
          <Button
            variant="quiet"
            commandfor="authenticator"
            command="show-modal"
            aria-label="Trocar o autenticador"
            disabled={connection.offline}
          >
            Trocar
          </Button>
        {/snippet}
      </ListRow>
    </List>
  </Panel>
  <Panel title="Sessão">
    <List>
      <ListRow title="Este aparelho" origin="Sai sozinho após 30 dias sem uso">
        {#snippet action()}
          <form method="post" action="?/signOut" {@attach enhance(warnWhenOffline)}>
            <Button variant="quiet" type="submit" disabled={connection.offline}>Sair</Button>
          </form>
        {/snippet}
      </ListRow>
      <ListRow title="Todos os aparelhos" origin="Inclui este">
        {#snippet action()}
          <Button
            variant="danger"
            commandfor="sign-out-all"
            command="show-modal"
            disabled={connection.offline}
          >
            Sair de todos
          </Button>
        {/snippet}
      </ListRow>
    </List>
  </Panel>
</div>

<PasswordDialog id="password" email={data.email} {form} onclosed={clearForm} />
<AuthenticatorDialog id="authenticator" email={data.email} {form} onclosed={clearForm} />
<SignOutAllDialog id="sign-out-all" {form} onclosed={clearForm} />

<style>
  div {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(20rem, 100%), 1fr));
    align-items: start;
    gap: var(--space-4);
  }

  div :global(li + li) {
    border-block-start: 1px solid var(--color-line);
  }
</style>
