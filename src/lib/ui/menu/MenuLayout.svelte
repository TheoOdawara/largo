<script lang="ts">
  import type { ComponentProps, Snippet } from 'svelte';
  import Menu from './Menu.svelte';

  type Props = ComponentProps<typeof Menu> & {
    /** O conteúdo da tela, que começa pelo PageHeader. */
    children: Snippet;
  };

  let { children, ...menu }: Props = $props();
</script>

<!-- O menu ao lado do conteúdo ou, no celular, embaixo dele. -->
<div>
  <Menu {...menu} />
  <main>{@render children()}</main>
</div>

<style>
  div {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
  }

  main {
    display: grid;
    align-content: start;
    gap: var(--space-4);
    min-inline-size: 0;
    padding: var(--space-6) max(var(--space-4), env(safe-area-inset-right)) var(--space-6)
      var(--space-4);
  }

  @media (width <= 760px) {
    div {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: 1fr auto;
      min-block-size: 100dvb;
    }

    /* A barra vem antes no HTML e fica embaixo na tela. */
    main {
      order: -1;
      padding-inline-start: max(var(--space-4), env(safe-area-inset-left));
    }
  }
</style>
