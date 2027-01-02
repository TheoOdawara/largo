<script lang="ts">
  import { onMount } from 'svelte';
  import '#lib/styles/app.css';
  import { watchUpdates } from '#lib/offline/updates.ts';
  import Toast from '#lib/ui/feedback/Toast.svelte';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();

  onMount(watchUpdates);
</script>

{@render children()}
<Toast />
