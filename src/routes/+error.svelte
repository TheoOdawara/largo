<script lang="ts">
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import Button from '#lib/ui/Button.svelte';
  import ScreenState from '#lib/ui/feedback/ScreenState.svelte';

  const canRetry = $derived(page.status >= 500);

  /** Abre a tela de novo sem a busca, que pode trazer o aviso da falha anterior. */
  const retry = () => location.assign(location.pathname);
</script>

<svelte:head>
  <title>Erro · LARGO</title>
</svelte:head>

<main>
  <ScreenState kind="error" title={page.error?.message ?? 'Algo deu errado.'}>
    {#snippet action()}
      {#if canRetry}
        <Button onclick={retry}>Tentar de novo</Button>
      {:else}
        <a href={resolve('/(app)')}>Ir para Hoje</a>
      {/if}
    {/snippet}
  </ScreenState>
</main>

<style>
  main {
    display: grid;
    place-content: center;
    min-block-size: 100svb;
    padding: var(--space-4);
  }

  a {
    display: grid;
    place-items: center;
    min-block-size: var(--size-control);
    padding-inline: var(--space-4);
    color: var(--color-link);
    font-weight: 700;
  }
</style>
