<script lang="ts">
  import { onMount } from 'svelte';
  import '#lib/styles/app.css';
  import { catchInstallPrompt } from '#lib/install/prompt.svelte.ts';
  import { watchUpdates } from '#lib/offline/updates.ts';
  import Toast from '#lib/ui/feedback/Toast.svelte';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();

  onMount(() => {
    watchUpdates();
    return catchInstallPrompt();
  });
</script>

{@render children()}
<Toast />
