<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from '../Icon.svelte';

  type Props =
    | { kind: 'loading'; title?: never; text?: never; action?: never }
    | { kind: 'empty' | 'error' | 'offline'; title: string; text?: string; action?: Snippet };

  let { kind, title, text, action }: Props = $props();

  const icons = { empty: 'box', error: 'error', offline: 'offline' } as const;
</script>

<div class={kind} role="status">
  {#if kind === 'loading'}
    <p class="reader-only">Carregando</p>
    <span></span>
    <span></span>
    <span></span>
  {:else}
    <Icon name={icons[kind]} />
    <h2>{title}</h2>
    {#if text}<p>{text}</p>{/if}
    {@render action?.()}
  {/if}
</div>

<style>
  div {
    display: grid;
    justify-items: center;
    gap: var(--space-2);
    padding-block: var(--space-6);
    color: var(--color-text-muted);
    text-align: center;

    & > :global(svg) {
      inline-size: 2rem;
      block-size: 2rem;
    }

    & > :global(button) {
      margin-block-start: var(--space-2);
    }
  }

  h2 {
    color: var(--color-text);
  }

  p {
    max-inline-size: 32ch;
    text-wrap: balance;
  }

  /* Cada bloco tem a altura de uma linha de lista, e a tela não pula quando o conteúdo chega. */
  .loading {
    justify-items: stretch;
    gap: var(--space-3);
    padding-block: 0;
  }

  span {
    block-size: 3rem;
    border-radius: var(--radius-control);
    background: var(--color-track);

    @media (prefers-reduced-motion: no-preference) {
      animation: pulse 1.6s ease-in-out infinite alternate;
    }
  }

  @keyframes pulse {
    to {
      opacity: 0.45;
    }
  }

  .reader-only {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
</style>
