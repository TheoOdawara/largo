<script lang="ts">
  import type { Snippet } from 'svelte';

  type Props = {
    title: string;
    /** A origem, embaixo do título. */
    origin?: string;
    value?: string;
    /** O prazo, embaixo do valor. */
    due?: string;
    late?: boolean;
    /** Um marcador ou um ícone de categoria, à esquerda. */
    leading?: Snippet;
    /** Um botão discreto, à direita, no lugar do valor. */
    action?: Snippet;
  };

  let { title, origin, value, due, late = false, leading, action }: Props = $props();
</script>

<li>
  {#if leading}
    <div class="leading">{@render leading()}</div>
  {/if}
  <div class="name">
    <strong>{title}</strong>
    {#if origin}<span>{origin}</span>{/if}
  </div>
  {#if action}
    <div class="action">{@render action()}</div>
  {:else}
    <div class="amount">
      {#if value}<strong>{value}</strong>{/if}
      {#if due}<span class={{ late }}>{due}</span>{/if}
    </div>
  {/if}
</li>

<style>
  li {
    display: grid;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
    align-items: center;
    min-block-size: 3.75rem;
    padding-block: var(--space-2);
  }

  /* A largura é fixa para o marcador e o ícone de categoria alinharem os títulos. */
  .leading {
    display: grid;
    place-items: center;
    inline-size: 2.5rem;
    margin-inline-end: var(--space-4);
  }

  .name {
    display: grid;
    grid-column: 2;
  }

  .amount {
    display: grid;
    grid-column: 3;
    justify-items: end;
    margin-inline-start: var(--space-4);
    text-align: end;
  }

  .action {
    grid-column: 3;
    justify-self: end;
    margin-inline-start: var(--space-2);
  }

  strong {
    font-weight: 600;
    overflow-wrap: anywhere;
    transition: color var(--duration);
  }

  span {
    color: var(--color-text-muted);
    font-size: var(--text-sm);
  }

  .late {
    color: var(--color-danger);
    font-weight: 600;
  }

  li:has(:global(:checked)) .name strong {
    color: var(--color-text-muted);
    text-decoration: line-through;
  }
</style>
