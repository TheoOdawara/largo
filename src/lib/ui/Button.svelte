<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';

  type Props = HTMLButtonAttributes & {
    /** O `danger` é um discreto em vermelho, para o que não se desfaz com um toque. */
    variant?: 'primary' | 'quiet' | 'danger';
  };

  let { variant = 'primary', type = 'button', children, ...attributes }: Props = $props();
</script>

<button class={variant} {type} {...attributes}>
  {@render children?.()}
</button>

<style>
  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    min-block-size: var(--size-control);
    padding-inline: var(--space-4);
    /* Aparece só no alto contraste do sistema, que apaga o fundo. */
    border: 1px solid transparent;
    border-radius: var(--radius-control);
    font-weight: 700;
    cursor: pointer;
    transition:
      translate var(--duration),
      box-shadow var(--duration),
      background-color var(--duration);
  }

  .primary {
    --edge: 3px;

    background: var(--color-action);
    color: var(--color-on-action);
    box-shadow: 0 var(--edge) 0 var(--color-action-edge);

    /* O botão afunda: anda a altura da borda, e a borda some. */
    &:active {
      translate: 0 var(--edge);
      box-shadow: none;
    }
  }

  .quiet,
  .danger {
    background: none;

    &:active {
      background: color-mix(in oklch, currentColor 18%, transparent);
    }
  }

  .quiet {
    color: var(--color-link);
  }

  .danger {
    color: var(--color-danger);
  }

  @media (hover: hover) {
    .primary:hover {
      background: oklch(from var(--color-action) calc(l + 0.04) c h);
    }

    :is(.quiet, .danger):hover:not(:active) {
      background: color-mix(in oklch, currentColor 10%, transparent);
    }
  }

  button:disabled {
    translate: none;
    box-shadow: none;
    cursor: not-allowed;
    opacity: 0.5;
  }
</style>
