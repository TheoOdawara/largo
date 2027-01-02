<script lang="ts">
  import type { Snippet } from 'svelte';
  import Samurai from './Samurai.svelte';

  /** O conteúdo é opcional: um título e uma frase, que dividem a cena com o samurai. */
  let { children }: { children?: Snippet } = $props();
</script>

<!-- Sem conteúdo, a cena ocupa a altura que o lugar dela der. -->
<div class="frame">
  <div class={['scene', { 'with-content': children }]}>
    <svg class="hills" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 24C60-2 120 2 190 20S330-8 400 18V100H0Z" fill="light-dark(#c6e0a8, #4d6a5a)" />
      <path
        d="M0 62C70 42 120 46 200 56S330 34 400 42V100H0Z"
        fill="light-dark(#aed48b, #42604f)"
      />
    </svg>
    {#if children}
      <div class="content">{@render children()}</div>
    {/if}
    <div class="samurai">
      <svg class="moon" viewBox="0 0 40 40" aria-hidden="true">
        <path
          d="M17 2A18 18 0 1 1 3 29A15 15 0 0 0 17 2Z"
          fill="light-dark(transparent, #ffe9b0)"
        />
      </svg>
      <Samurai />
    </div>
  </div>
</div>

<style>
  .frame {
    block-size: 100%;
    container-type: inline-size;
  }

  .scene {
    --samurai-size: min(78%, 24rem);

    position: relative;
    isolation: isolate;
    min-block-size: 100%;
    border-radius: var(--radius-panel);
    background: var(--color-scene);
    overflow: clip;
    transition: background-color calc(4 * var(--duration));
  }

  .hills {
    position: absolute;
    inset: auto 0 0;
    z-index: -1;
    inline-size: 100%;
    block-size: 24%;
  }

  .hills path,
  .moon path {
    transition: fill calc(4 * var(--duration));
  }

  .samurai {
    position: absolute;
    inset: auto 0 6%;
    justify-self: center;
    block-size: var(--samurai-size);
    inline-size: fit-content;
    margin-inline: auto;
  }

  .moon {
    position: absolute;
    inset: 2% auto auto 0;
    inline-size: 15%;
  }

  .content {
    display: grid;
    gap: var(--space-2);
    max-inline-size: 20rem;
    padding: var(--space-6);
    text-wrap: balance;
  }

  /* No espaço estreito, o texto fica em cima e o samurai embaixo. */
  .with-content {
    --samurai-size: 11.5rem;

    padding-block-end: 13rem;
  }

  @container (inline-size > 38rem) {
    .with-content {
      --samurai-size: 84%;

      min-block-size: 15rem;
      padding-block-end: 0;
    }

    .with-content .samurai {
      inset-inline: auto 10%;
    }
  }
</style>
