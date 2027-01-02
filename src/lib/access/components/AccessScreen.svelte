<script lang="ts">
  import type { Snippet } from 'svelte';
  import Logo from '#lib/ui/brand/Logo.svelte';
  import Scene from '#lib/ui/brand/Scene.svelte';

  type Props = {
    title: string;
    /** Uma frase embaixo do título. */
    text?: string;
    /** No celular, encolhe a cena e tira o logo, para caber um formulário maior. */
    compact?: boolean;
    /** O formulário. */
    children: Snippet;
  };

  let { title, text, compact = false, children }: Props = $props();
</script>

<svelte:head>
  <title>{title} · LARGO</title>
</svelte:head>

<!-- A cena e o formulário da entrada e do primeiro acesso. -->
<div class={['screen', { compact }]}>
  <div class="scene"><Scene /></div>
  <main>
    <div class="logo"><Logo /></div>
    <header>
      <h1>{title}</h1>
      {#if text}<p>{text}</p>{/if}
    </header>
    {@render children()}
  </main>
</div>

<style>
  .screen {
    --scene-size: clamp(11rem, 38svb, 19rem);

    display: grid;
    grid-template-rows: auto 1fr;
    min-block-size: 100svb;

    &.compact {
      --scene-size: 10rem;
    }
  }

  /* No celular, a cena encosta no topo: os cantos de cima ficam fora da tela. */
  .scene {
    block-size: calc(var(--scene-size) + var(--radius-panel));
    margin-block-start: calc(-1 * var(--radius-panel));
  }

  main {
    display: grid;
    align-content: start;
    gap: var(--space-6);
    inline-size: min(100%, 26rem);
    margin-inline: auto;
    padding: var(--space-6) max(var(--space-4), env(safe-area-inset-right))
      max(var(--space-6), env(safe-area-inset-bottom))
      max(var(--space-4), env(safe-area-inset-left));
  }

  .logo {
    inline-size: 10rem;
  }

  .logo > :global(svg) {
    block-size: auto;
  }

  .compact .logo {
    display: none;
  }

  header {
    display: grid;
    gap: var(--space-1);
  }

  p {
    color: var(--color-text-muted);
  }

  @media (width > 760px) {
    .screen {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
      grid-template-rows: minmax(0, 1fr);
    }

    .scene {
      order: 1;
      block-size: auto;
      margin: var(--space-4) var(--space-4) var(--space-4) 0;
    }

    main {
      align-content: center;
    }

    .compact .logo {
      display: block;
    }
  }
</style>
