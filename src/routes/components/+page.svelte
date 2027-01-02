<script lang="ts">
  import type { MenuGroup, MenuItem } from '#lib/ui/menu/items.ts';
  import MenuLayout from '#lib/ui/menu/MenuLayout.svelte';
  import PageHeader from '#lib/ui/PageHeader.svelte';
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

<MenuLayout
  current={today.href}
  {groups}
  {bar}
  action={{ label: 'Registrar', onclick: () => undefined }}
>
  <PageHeader title="Componentes" offline />
  <BrandExamples />
  <div class="columns">
    <div><ButtonExamples /><FormExamples /></div>
    <div><ListExamples /></div>
    <div><FeedbackExamples /></div>
    <div><IconExamples /></div>
  </div>
</MenuLayout>

<style>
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
</style>
