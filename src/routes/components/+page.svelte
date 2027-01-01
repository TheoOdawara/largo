<script lang="ts">
  import type { MenuGroup, MenuItem } from '#lib/ui/menu/items.ts';
  import Menu from '#lib/ui/menu/Menu.svelte';
  import ThemeButton from '#lib/ui/menu/ThemeButton.svelte';
  import BrandExamples from './BrandExamples.svelte';
  import ButtonExamples from './ButtonExamples.svelte';
  import FeedbackExamples from './FeedbackExamples.svelte';
  import FormExamples from './FormExamples.svelte';
  import IconExamples from './IconExamples.svelte';
  import ListExamples from './ListExamples.svelte';

  // O menu completo. Os endereços são desta página, porque as telas ainda não existem.
  const today: MenuItem = { href: '#today', label: 'Hoje', icon: 'house' };
  const journey: MenuItem = { href: '#journey', label: 'Jornada', icon: 'trail' };
  const tasks: MenuItem = { href: '#tasks', label: 'Tasks', icon: 'task' };
  const groups: MenuGroup[] = [
    { items: [today, journey] },
    {
      title: 'Dinheiro',
      items: [
        { href: '#month', label: 'Mês', icon: 'month' },
        { href: '#transactions', label: 'Lançamentos', icon: 'list' },
        { href: '#bills', label: 'Contas a pagar', icon: 'bill' },
        { href: '#next-months', label: 'Próximos meses', icon: 'next' },
      ],
    },
    { title: 'Tempo', items: [tasks, { href: '#agenda', label: 'Agenda', icon: 'calendar' }] },
    { items: [{ href: '#settings', label: 'Ajustes', icon: 'settings' }] },
  ];
  const bar: MenuItem[] = [
    today,
    { href: '#money', label: 'Dinheiro', icon: 'month' },
    tasks,
    journey,
  ];
</script>

<svelte:head>
  <title>Componentes · LARGO</title>
</svelte:head>

<div class="frame">
  <Menu
    current={today.href}
    {groups}
    {bar}
    action={{ label: 'Registrar', onclick: () => undefined }}
  />
  <main>
    <header>
      <h1>Componentes</h1>
      <div class="phone-only"><ThemeButton /></div>
    </header>
    <BrandExamples />
    <div class="columns">
      <div><ButtonExamples /><FormExamples /></div>
      <div><ListExamples /></div>
      <div><FeedbackExamples /></div>
      <div><IconExamples /></div>
    </div>
  </main>
</div>

<style>
  .frame {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
  }

  main {
    display: grid;
    align-content: start;
    gap: var(--space-4);
    min-inline-size: 0;
    padding: var(--space-6) var(--space-4);
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
    min-block-size: var(--size-control);
  }

  .phone-only {
    display: none;
  }

  .columns {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(20rem, 100%), 1fr));
    align-items: start;
    gap: var(--space-4);

    & > div {
      display: grid;
      gap: var(--space-4);
      min-inline-size: 0;
    }
  }

  @media (width <= 760px) {
    .frame {
      grid-template-columns: minmax(0, 1fr);
    }

    /* A barra vem antes no HTML e fica embaixo na tela. */
    main {
      order: -1;
    }

    .phone-only {
      display: block;
    }
  }
</style>
