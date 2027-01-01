<script lang="ts">
  import type { Snippet } from 'svelte';
  import Button from '../Button.svelte';

  type Props = {
    /** O botão que abre o diálogo aponta para este id: commandfor={id} command="show-modal". */
    id: string;
    title: string;
    children: Snippet;
    /** O botão que confirma, à direita de "Cancelar". */
    action: Snippet;
  };

  let { id, title, children, action }: Props = $props();
</script>

<!-- O navegador abre, prende o foco, fecha com Esc e no fundo, e devolve o foco a quem abriu. -->
<dialog {id} closedby="any" aria-labelledby="{id}-title">
  <h2 id="{id}-title">{title}</h2>
  {@render children()}
  <footer>
    <Button variant="quiet" commandfor={id} command="close">Cancelar</Button>
    {@render action()}
  </footer>
</dialog>

<style>
  dialog {
    gap: var(--space-4);
    inline-size: min(26rem, 100vi - 2 * var(--space-4));
    max-block-size: calc(100dvb - 2 * var(--space-4));
    padding: var(--space-6);
    border: 0;
    border-radius: var(--radius-panel);
    background: var(--color-surface);
    color: inherit;
    box-shadow: var(--shadow-float);

    /* Entra e sai com animação, mesmo saindo de display: none. */
    opacity: 0;
    translate: 0 -0.75rem;
    transition:
      opacity var(--duration),
      translate var(--duration) var(--ease-out),
      overlay var(--duration) allow-discrete,
      display var(--duration) allow-discrete;

    &[open] {
      display: grid;
      opacity: 1;
      translate: 0;

      @starting-style {
        opacity: 0;
        translate: 0 -0.75rem;
      }
    }

    &::backdrop {
      background: var(--color-backdrop);
    }
  }

  footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--space-2);
  }

  /* A página atrás do diálogo não rola. */
  :global(:root:has(dialog:modal)) {
    overflow: hidden;
    scrollbar-gutter: stable;
  }
</style>
