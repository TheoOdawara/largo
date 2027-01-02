<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';

  type Props = Omit<HTMLInputAttributes, 'type'> & {
    /** O que o leitor de tela diz, como "Pagar Luz". */
    label: string;
  };

  let { label, checked = $bindable(false), ...attributes }: Props = $props();
</script>

<input type="checkbox" aria-label={label} bind:checked {...attributes} />

<style>
  input {
    appearance: none;
    display: grid;
    place-items: center;
    flex: none;
    position: relative;
    inline-size: 1.75rem;
    block-size: 1.75rem;
    margin: 0;
    border: 2.5px solid var(--color-control);
    border-radius: 50%;
    cursor: pointer;
    transition:
      background-color var(--duration),
      border-color var(--duration);

    /* O alvo de toque tem 44 px, sem mudar o desenho. */
    &::after {
      content: '';
      position: absolute;
      inset: -0.625rem;
    }

    &::before {
      content: '';
      inline-size: 0.875rem;
      block-size: 0.5rem;
      border: solid var(--color-on-checked);
      border-width: 0 0 2.5px 2.5px;
      rotate: -45deg;
      translate: 0 -0.125rem;
      scale: 0;
      transition: scale var(--duration) var(--ease-out);
    }

    &:checked {
      border-color: var(--color-checked);
      background: var(--color-checked);

      &::before {
        scale: 1;
      }
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }

    /* No alto contraste do sistema, o navegador troca as cores: volta o desenho nativo. */
    @media (forced-colors: active) {
      appearance: auto;

      &::before {
        display: none;
      }
    }
  }
</style>
