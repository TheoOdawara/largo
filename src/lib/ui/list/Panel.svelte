<script lang="ts">
  import type { Snippet } from 'svelte';

  type Props = {
    title: string;
    /** Fica à direita do título: um total ou uma ação. */
    aside?: Snippet;
    children: Snippet;
  };

  let { title, aside, children }: Props = $props();

  const titleId = $props.id();
</script>

<section aria-labelledby={titleId}>
  <header>
    <h2 id={titleId}>{title}</h2>
    {#if aside}
      <div>{@render aside()}</div>
    {/if}
  </header>
  {@render children()}
</section>

<style>
  section {
    display: grid;
    align-content: start;
    gap: var(--space-4);
    min-inline-size: 0;
    padding: var(--space-6);
    border-radius: var(--radius-panel);
    background: var(--color-surface);
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
  }

  h2 {
    font-size: var(--text-lg);
  }

  div {
    flex: none;
    color: var(--color-text-muted);
  }

  /* O texto da ação alinha com a borda do conteúdo, e a altura dela não empurra o título. */
  div:has(> :global(button)) {
    margin-block: calc(-1 * var(--space-3));
    margin-inline-end: calc(-1 * var(--space-4));
  }
</style>
