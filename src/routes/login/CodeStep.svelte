<script lang="ts">
  import { enhance } from '$app/forms';
  import AccessForm from '#lib/access/components/AccessForm.svelte';
  import AccessScreen from '#lib/access/components/AccessScreen.svelte';
  import CodeField from '#lib/access/components/CodeField.svelte';
  import { warnWhenOffline } from '#lib/offline/submit.ts';
  import Button from '#lib/ui/Button.svelte';
  import type { PageProps } from './$types';

  let { form }: Pick<PageProps, 'form'> = $props();

  const errors = $derived(form && 'errors' in form ? form.errors : undefined);
</script>

<AccessScreen
  title="Código do autenticador"
  text="Abra o aplicativo autenticador e digite os 6 números."
>
  <div>
    <AccessForm action="?/code" submit="Entrar" message={form?.message}>
      <CodeField label="Código" error={errors?.code} />
    </AccessForm>
    <form method="post" action="?/back" {@attach enhance(warnWhenOffline)}>
      <Button variant="quiet" type="submit">Voltar</Button>
    </form>
  </div>
</AccessScreen>

<style>
  div,
  form {
    display: grid;
    gap: var(--space-3);
  }
</style>
