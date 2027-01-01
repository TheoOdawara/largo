<script lang="ts">
  import '#lib/styles/app.css';
  import Toast from '#lib/ui/feedback/Toast.svelte';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
</script>

{@render children()}
<Toast />
