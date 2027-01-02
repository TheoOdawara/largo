<script lang="ts">
  import { onMount } from 'svelte';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import { watchConnection } from '#lib/offline/connection.svelte.ts';
  import type { MenuItem } from '#lib/ui/menu/items.ts';
  import MenuLayout from '#lib/ui/menu/MenuLayout.svelte';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();

  onMount(watchConnection);

  const items: MenuItem[] = [
    { href: resolve('/(app)'), label: 'Hoje', icon: 'house' },
    { href: resolve('/(app)/settings'), label: 'Ajustes', icon: 'settings' },
  ];

  // No servidor, o resolve devolve um endereço relativo. Os dois lados da comparação saem dele.
  const current = $derived(page.route.id ? resolve(page.route.id) : '');
</script>

<MenuLayout {current} groups={[{ items }]} bar={items}>
  {@render children()}
</MenuLayout>
