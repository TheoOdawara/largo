<script lang="ts">
  import { onMount, untrack } from 'svelte';
  import { connection } from '#lib/offline/connection.svelte.ts';
  import Button from '#lib/ui/Button.svelte';
  import Dialog from '#lib/ui/feedback/Dialog.svelte';
  import { showToast, toast } from '#lib/ui/feedback/toast.svelte.ts';
  import Icon from '#lib/ui/Icon.svelte';
  import { install } from './prompt.svelte.ts';

  const STORAGE_KEY = 'install-notice';
  const TEXT = 'Instale o LARGO para abrir sem o navegador.';

  let steps: { open: () => void };
  let needsSteps = $state(false);

  onMount(() => (needsSteps = isIos()));

  $effect(() => {
    if (!install.prompt && !needsSteps) return;
    untrack(offer);
  });

  function offer() {
    const isInstalled = matchMedia('(display-mode: standalone)').matches;
    // O de versão nova vale mais, e este fica para a próxima abertura.
    if (isInstalled || connection.offline || toast.open || localStorage.getItem(STORAGE_KEY))
      return;

    const answer = (act?: () => void) => () => {
      localStorage.setItem(STORAGE_KEY, 'answered');
      act?.();
    };
    showToast(TEXT, {
      ...(needsSteps
        ? { label: 'Ver como', onclick: answer(() => steps.open()) }
        : { label: 'Instalar', onclick: answer(() => void install.prompt?.()) }),
      ondismiss: answer(),
    });
  }

  /** O iPhone e o iPad só instalam pelo menu do navegador. O iPad se apresenta como um Mac. */
  function isIos() {
    const { userAgent, maxTouchPoints } = navigator;
    return /iPhone|iPad/.test(userAgent) || (userAgent.includes('Macintosh') && maxTouchPoints > 1);
  }
</script>

<Dialog bind:this={steps} id="install-steps" title="Instalar o LARGO" cancel={false}>
  <ol role="list">
    <li><span><Icon name="share" /></span>Toque em Compartilhar, no navegador.</li>
    <li><span><Icon name="add-to-home" /></span>Escolha “Adicionar à Tela de Início”.</li>
  </ol>
  {#snippet action()}
    <Button commandfor="install-steps" command="close">Entendi</Button>
  {/snippet}
</Dialog>

<style>
  ol {
    display: grid;
    gap: var(--space-4);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: center;
    gap: var(--space-3);
  }

  span {
    display: grid;
    place-items: center;
    inline-size: 2.5rem;
    block-size: 2.5rem;
    border-radius: var(--radius-control);
    background: var(--color-category-sky-soft);
    color: var(--color-category-sky);
  }
</style>
