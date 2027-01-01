<script lang="ts">
  import type { PageProps } from './$types';
  import CodeStep from './CodeStep.svelte';
  import PasswordStep from './PasswordStep.svelte';

  let { data, form }: PageProps = $props();
</script>

{#if data.step === 'code'}
  <CodeStep {form} />
{:else}
  <PasswordStep {form} />
{/if}
