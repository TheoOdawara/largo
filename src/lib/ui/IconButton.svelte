<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';

  /** O conteúdo é um Icon com label, que dá o nome do botão. */
  let { type = 'button', children, ...attributes }: HTMLButtonAttributes = $props();
</script>

<button {type} {...attributes}>
  {@render children?.()}
</button>

<style>
  button {
    display: inline-grid;
    place-items: center;
    flex: none;
    inline-size: var(--size-control);
    block-size: var(--size-control);
    padding: 0;
    border: 0;
    border-radius: var(--radius-control);
    background: none;
    color: var(--color-text-muted);
    cursor: pointer;
    transition:
      background-color var(--duration),
      color var(--duration);
  }

  @media (hover: hover) {
    button:hover {
      background: color-mix(in oklch, currentColor 10%, transparent);
    }
  }

  button:active {
    background: color-mix(in oklch, currentColor 18%, transparent);
  }

  button:disabled {
    background: none;
    cursor: not-allowed;
    opacity: 0.5;
  }
</style>
