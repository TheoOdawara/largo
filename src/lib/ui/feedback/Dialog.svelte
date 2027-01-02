<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLDialogAttributes } from 'svelte/elements';
  import Button from '../Button.svelte';

  type Props = {
    /** O botão que abre o diálogo aponta para este id: commandfor={id} command="show-modal". */
    id: string;
    title: string;
    /** Uma frase embaixo do título. */
    text?: string;
    /** Com `closerequest`, um toque no fundo não fecha: só "Cancelar" e Esc. */
    closedby?: HTMLDialogAttributes['closedby'];
    /** Sem nada a confirmar, o diálogo fica só com o botão de `action`. */
    cancel?: boolean;
    /** Roda depois que o diálogo some da tela. */
    onclosed?: () => void;
    children?: Snippet;
    /** O botão que confirma, à direita de "Cancelar". */
    action: Snippet;
  };

  let {
    id,
    title,
    text,
    closedby = 'any',
    cancel = true,
    onclosed,
    children,
    action,
  }: Props = $props();

  let dialog: HTMLDialogElement;
  let uses = $state(0);

  export function open() {
    dialog.showModal();
  }

  export function close() {
    dialog.close();
  }

  /** Espera a animação de saída, para o conteúdo não mudar enquanto ainda aparece. */
  async function reset() {
    await Promise.allSettled(dialog.getAnimations().map(({ finished }) => finished));
    uses += 1;
    onclosed?.();
  }
</script>

<!-- O navegador abre, prende o foco, fecha com Esc e no fundo, e devolve o foco a quem abriu. -->
<dialog
  {id}
  {closedby}
  aria-labelledby="{id}-title"
  aria-describedby={text ? `${id}-text` : undefined}
  bind:this={dialog}
  onclose={reset}
>
  <h2 id="{id}-title">{title}</h2>
  {#if text}<p id="{id}-text">{text}</p>{/if}
  <!-- A cada uso, o conteúdo recomeça vazio. -->
  {#key uses}{@render children?.()}{/key}
  <footer>
    {#if cancel}
      <Button variant="quiet" commandfor={id} command="close">Cancelar</Button>
    {/if}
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

  p {
    color: var(--color-text-muted);
    text-wrap: balance;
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
