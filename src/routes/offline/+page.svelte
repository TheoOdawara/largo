<script lang="ts">
  import Button from '#lib/ui/Button.svelte';
  import ScreenState from '#lib/ui/feedback/ScreenState.svelte';

  // O service worker entrega esta tela no endereço que a pessoa abriu. Pelo menu, o endereço é o dela.
  function retry() {
    if (location.pathname === '/offline') location.assign('/');
    else location.reload();
  }
</script>

<svelte:window ononline={retry} />

<svelte:head>
  <title>Sem conexão · LARGO</title>
</svelte:head>

<main>
  <ScreenState kind="offline" title="Sem conexão." text="Conecte-se à internet para entrar.">
    {#snippet action()}<Button onclick={retry}>Tentar de novo</Button>{/snippet}
  </ScreenState>
</main>

<style>
  main {
    display: grid;
    place-content: center;
    min-block-size: 100svb;
    padding: var(--space-4);
  }
</style>
