<script lang="ts">
  import AccessForm from '#lib/access/components/AccessForm.svelte';
  import AccessScreen from '#lib/access/components/AccessScreen.svelte';
  import TextField from '#lib/ui/form/TextField.svelte';
  import type { PageProps } from './$types';

  let { form }: Pick<PageProps, 'form'> = $props();

  const errors = $derived(form && 'errors' in form ? form.errors : undefined);
</script>

<AccessScreen title="Entrar">
  <AccessForm action="?/password" submit="Continuar" message={form?.message}>
    <TextField
      label="E-mail"
      name="email"
      type="email"
      autocomplete="username"
      autocapitalize="none"
      spellcheck="false"
      enterkeyhint="next"
      required
      value={form?.email}
      error={errors?.email}
    />
    <TextField
      label="Senha"
      name="password"
      type="password"
      autocomplete="current-password"
      enterkeyhint="go"
      required
      error={errors?.password}
    />
  </AccessForm>
</AccessScreen>
