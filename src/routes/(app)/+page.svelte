<script lang="ts">
  import { onMount } from 'svelte';
  import InstallNotice from '#lib/install/InstallNotice.svelte';
  import { connection } from '#lib/offline/connection.svelte.ts';
  import Scene from '#lib/ui/brand/Scene.svelte';
  import PageHeader from '#lib/ui/PageHeader.svelte';
  import type { PageProps } from './$types';
  import { formatToday } from './today.ts';

  let { data }: PageProps = $props();

  let mounted = $state(false);
  onMount(() => void (mounted = true));

  // O servidor não sabe o fuso do aparelho. O navegador acerta a data assim que assume a página.
  const today = $derived(
    mounted ? formatToday(new Date()) : formatToday(data.now, 'America/Sao_Paulo'),
  );
</script>

<svelte:head>
  <title>Hoje · LARGO</title>
</svelte:head>

<PageHeader title={today} offline={connection.offline} />
<div>
  <Scene>
    <h2>Nada por aqui ainda</h2>
    <p>Seus lançamentos vão aparecer nesta tela.</p>
  </Scene>
</div>
<InstallNotice />

<style>
  h2 {
    font-size: var(--text-title);
  }
</style>
