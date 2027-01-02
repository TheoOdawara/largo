<script lang="ts">
  import Icon from './Icon.svelte';
  import ThemeButton from './menu/ThemeButton.svelte';

  /** Com `offline`, avisa embaixo do título que a tela pode não ser a de agora. */
  let { title, offline = false }: { title: string; offline?: boolean } = $props();
</script>

<!-- No computador, o botão de tema fica no menu lateral. -->
<header>
  <h1>{title}</h1>
  <div><ThemeButton /></div>
  <!-- Vazio, ele só existe para o leitor de tela anunciar a queda da internet. -->
  <p role="status">
    {#if offline}<Icon name="offline" />Sem conexão.{/if}
  </p>
</header>

<style>
  header {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    column-gap: var(--space-3);
    min-block-size: var(--size-control);
  }

  p {
    display: flex;
    grid-column: 1 / -1;
    align-items: center;
    gap: var(--space-2);
    color: var(--color-text-muted);
    font-weight: 600;
  }

  div {
    display: none;
  }

  @media (width <= 760px) {
    div {
      display: block;
    }
  }
</style>
