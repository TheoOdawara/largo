<script lang="ts">
  import Button from '../Button.svelte';
  import { toast } from './toast.svelte.ts';

  const DURATION = 6_000;

  let popover: HTMLElement;
  let hovered = $state(false);
  let focused = $state(false);

  const message = $derived(toast.message);

  $effect(() => {
    popover.togglePopover(toast.open);
  });

  // Um aviso novo, a saída do ponteiro ou a do foco recomeçam a contagem.
  $effect(() => {
    if (!toast.open || !message || message.action || hovered || focused) return;

    const timer = setTimeout(toast.close, DURATION);
    return () => clearTimeout(timer);
  });

  function act() {
    toast.close();
    message?.action?.onclick();
  }

  function dismiss() {
    toast.close();
    message?.action?.ondismiss?.();
  }
</script>

<!-- O role fica fora do popover, sempre na página, para o leitor de tela anunciar cada aviso. -->
<div
  role="status"
  onpointerenter={() => (hovered = true)}
  onpointerleave={() => (hovered = false)}
  onfocusin={() => (focused = true)}
  onfocusout={() => (focused = false)}
>
  <div class="toast" popover="manual" bind:this={popover}>
    <p>{message?.text}</p>
    {#if message?.action}
      <Button variant="quiet" onclick={act}>{message.action.label}</Button>
      <Button variant="quiet" onclick={dismiss}>Fechar</Button>
    {/if}
  </div>
</div>

<style>
  .toast {
    inset: max(var(--space-4), env(safe-area-inset-top)) 0 auto;
    align-items: center;
    flex-wrap: wrap;
    justify-content: flex-end;
    inline-size: fit-content;
    max-inline-size: calc(100vi - 2 * var(--space-4));
    margin-inline: auto;
    padding: var(--space-1) var(--space-4);
    border: 1px solid var(--color-line);
    border-radius: var(--radius-control);
    background: var(--color-surface);
    color: var(--color-text);
    box-shadow: var(--shadow-float);

    opacity: 0;
    translate: 0 -1rem;
    transition:
      opacity var(--duration),
      translate var(--duration) var(--ease-out),
      overlay var(--duration) allow-discrete,
      display var(--duration) allow-discrete;

    &:popover-open {
      display: flex;
      opacity: 1;
      translate: 0;

      @starting-style {
        opacity: 0;
        translate: 0 -1rem;
      }
    }
  }

  p {
    flex: 1 1 auto;
    margin-inline-end: var(--space-2);
    padding-block: var(--space-2);
    overflow-wrap: anywhere;
  }
</style>
