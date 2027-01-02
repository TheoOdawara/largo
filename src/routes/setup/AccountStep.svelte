<script lang="ts">
  import { onMount } from 'svelte';
  import AccessForm from '#lib/access/components/AccessForm.svelte';
  import AccessScreen from '#lib/access/components/AccessScreen.svelte';
  import TextField from '#lib/ui/form/TextField.svelte';
  import type { PageProps } from './$types';

  let { form }: Pick<PageProps, 'form'> = $props();

  const errors = $derived(form && 'errors' in form ? form.errors : undefined);

  let setupCode = $state('');

  // O código pode vir no link, depois do #, que o navegador não envia ao servidor.
  function readLink() {
    const code = location.hash.slice(1);
    if (!code) return;

    try {
      setupCode = decodeURIComponent(code);
    } catch {
      // Um % solto no código não é um endereço codificado.
      setupCode = code;
    }
  }

  onMount(readLink);
</script>

<svelte:window onhashchange={readLink} />

<AccessScreen title="Primeiro acesso" text="Crie a conta do dono desta instância." compact>
  <AccessForm action="?/account" submit="Continuar" message={form?.message}>
    <TextField
      label="Código de instalação"
      name="setupCode"
      autocomplete="off"
      autocapitalize="none"
      spellcheck="false"
      enterkeyhint="next"
      required
      bind:value={setupCode}
      error={errors?.setupCode}
    />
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
      autocomplete="new-password"
      enterkeyhint="go"
      required
      error={errors?.password}
    />
  </AccessForm>
</AccessScreen>
