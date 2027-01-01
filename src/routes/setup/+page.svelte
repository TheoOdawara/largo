<script lang="ts">
  import type { PageProps } from './$types';
  import AccountStep from './AccountStep.svelte';
  import AuthenticatorStep from './AuthenticatorStep.svelte';

  let { form }: PageProps = $props();
</script>

{#if form && 'authenticator' in form && form.authenticator}
  <AuthenticatorStep
    authenticator={form.authenticator}
    error={'errors' in form ? form.errors?.code : undefined}
    message={'message' in form ? form.message : undefined}
  />
{:else}
  <AccountStep {form} />
{/if}
