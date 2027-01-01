<script lang="ts">
  import { enhance } from '$app/forms';
  import Button from '#lib/ui/Button.svelte';
  import List from '#lib/ui/list/List.svelte';
  import ListRow from '#lib/ui/list/ListRow.svelte';
  import Panel from '#lib/ui/list/Panel.svelte';
  import PageHeader from '#lib/ui/PageHeader.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>Ajustes · LARGO</title>
</svelte:head>

<PageHeader title="Ajustes" />
<div>
  <Panel title="Acesso">
    <List>
      <ListRow title="E-mail" origin={data.email} />
      <ListRow title="Autenticador" origin="Cadastrado em {data.authenticatorSince}" />
    </List>
  </Panel>
  <Panel title="Sessão">
    <List>
      <ListRow title="Este aparelho" origin="Sai sozinho após 30 dias sem uso">
        {#snippet action()}
          <form method="post" action="?/signOut" {@attach enhance()}>
            <Button variant="quiet" type="submit">Sair</Button>
          </form>
        {/snippet}
      </ListRow>
    </List>
  </Panel>
</div>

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
