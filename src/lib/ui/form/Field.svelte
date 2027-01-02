<script lang="ts">
  import type { Snippet } from 'svelte';

  type Props = {
    /** O id do controle. O do erro é ele seguido de `-error`. */
    id: string;
    label: string;
    error?: string;
    children: Snippet;
  };

  let { id, label, error, children }: Props = $props();
</script>

<!-- O que o campo de texto e o seletor têm em comum: rótulo, borda e erro. -->
<div>
  <label for={id}>{label}</label>
  {@render children()}
  {#if error}
    <p id="{id}-error">{error}</p>
  {/if}
</div>

<style>
  div {
    display: grid;
    gap: var(--space-1);
  }

  label {
    color: var(--color-text-muted);
  }

  p {
    color: var(--color-danger);
    font-size: var(--text-sm);
  }

  div :global(:is(input, select)) {
    inline-size: 100%;
    min-block-size: var(--size-control);
    padding-inline: var(--space-3);
    border: 1.5px solid var(--color-control);
    border-radius: var(--radius-control);
    background: transparent;
    transition: border-color var(--duration);

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }

  div :global(:is(input, select)[aria-invalid='true']) {
    border-color: var(--color-danger);
  }
</style>
