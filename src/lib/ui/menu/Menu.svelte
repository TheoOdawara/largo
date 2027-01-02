<script lang="ts">
  import Button from '../Button.svelte';
  import Icon from '../Icon.svelte';
  import Logo from '../brand/Logo.svelte';
  import type { MenuGroup, MenuItem } from './items.ts';
  import ThemeButton from './ThemeButton.svelte';

  type Props = {
    /** O endereço da tela aberta. */
    current: string;
    /** Os itens do menu lateral. */
    groups: MenuGroup[];
    /** Os itens da barra do celular, que cabe até quatro e a ação. */
    bar: MenuItem[];
    /** O botão em destaque, como "Registrar". */
    action?: { label: string; onclick: () => void };
  };

  let { current, groups, bar, action }: Props = $props();

  const id = $props.id();
  const middle = $derived(Math.ceil(bar.length / 2));
</script>

{#snippet link({ href, label, icon }: MenuItem)}
  <li>
    <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- quem usa o menu resolve o endereço -->
    <a {href} aria-current={href === current ? 'page' : undefined}><Icon name={icon} />{label}</a>
  </li>
{/snippet}

<!-- Os dois ficam no HTML, e a largura da tela mostra um. -->
<nav class="side" aria-label="Menu">
  <header>
    <div class="logo"><Logo /></div>
    <ThemeButton />
  </header>
  {#if action}
    <Button onclick={action.onclick}><Icon name="plus" />{action.label}</Button>
  {/if}
  {#each groups as { title, items }, index (index)}
    <div>
      {#if title}<p id="{id}-{index}">{title}</p>{/if}
      <ul role="list" aria-labelledby={title ? `${id}-${index}` : undefined}>
        {#each items as item (item.href)}{@render link(item)}{/each}
      </ul>
    </div>
  {/each}
</nav>

<nav class="bar" aria-label="Menu">
  <ul role="list">
    {#each bar.slice(0, middle) as item (item.href)}{@render link(item)}{/each}
    {#if action}
      <li class="action">
        <Button onclick={action.onclick}><Icon name="plus" />{action.label}</Button>
      </li>
    {/if}
    {#each bar.slice(middle) as item (item.href)}{@render link(item)}{/each}
  </ul>
</nav>

<style>
  nav {
    background: var(--color-surface);
  }

  a {
    display: flex;
    align-items: center;
    min-block-size: var(--size-control);
    border-radius: var(--radius-control);
    color: inherit;
    font-weight: 600;
    text-decoration: none;
    transition:
      background-color var(--duration),
      color var(--duration);

    &[aria-current='page'] {
      color: var(--color-link);
    }
  }

  .side {
    position: sticky;
    inset-block-start: 0;
    display: grid;
    align-content: start;
    gap: var(--space-4);
    inline-size: 15.25rem;
    block-size: 100dvb;
    padding: var(--space-4);
    padding-inline-start: max(var(--space-4), env(safe-area-inset-left));
    border-inline-end: 1px solid var(--color-line);
    overflow-y: auto;

    & header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    & .logo {
      inline-size: 8rem;
      margin-inline-start: var(--space-2);
    }

    & .logo > :global(svg) {
      block-size: auto;
    }

    & p {
      padding: var(--space-1) var(--space-3);
      color: var(--color-text-muted);
      font-size: var(--text-sm);
    }

    & a {
      gap: var(--space-3);
      padding-inline: var(--space-3);

      &[aria-current='page'] {
        background: var(--color-selected);
      }
    }

    @media (hover: hover) {
      & a:not([aria-current]):hover {
        background: var(--color-surface-soft);
      }
    }
  }

  .bar {
    display: none;
    position: sticky;
    inset-block-end: 0;
    z-index: 1;
    padding: var(--space-1) max(var(--space-1), env(safe-area-inset-right))
      max(var(--space-1), env(safe-area-inset-bottom))
      max(var(--space-1), env(safe-area-inset-left));
    border-block-start: 1px solid var(--color-line);

    & ul {
      display: grid;
      grid-auto-columns: minmax(0, 1fr);
      grid-auto-flow: column;
      align-items: center;
    }

    & a {
      flex-direction: column;
      justify-content: center;
      gap: var(--space-1);
      min-block-size: 3.5rem;
      color: var(--color-text-muted);
      font-size: var(--text-sm);

      &[aria-current='page'] {
        color: var(--color-link);
      }
    }

    & .action > :global(button) {
      flex-direction: column;
      gap: var(--space-1);
      inline-size: 100%;
      min-block-size: 3.5rem;
      padding-inline: 0;
      font-size: var(--text-sm);
    }
  }

  @media (width <= 760px) {
    .side {
      display: none;
    }

    .bar {
      display: block;
    }

    /* A rolagem até o controle com foco para antes da barra, que o cobriria. */
    :global(:root:has(.bar)) {
      scroll-padding-block-end: calc(5rem + env(safe-area-inset-bottom));
    }
  }
</style>
