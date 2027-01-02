<script lang="ts">
  import AccessForm from '#lib/access/components/AccessForm.svelte';
  import AccessScreen from '#lib/access/components/AccessScreen.svelte';
  import AuthenticatorKey from '#lib/access/components/AuthenticatorKey.svelte';
  import CodeField from '#lib/access/components/CodeField.svelte';
  import type { Authenticator } from '#lib/access/server/authenticator.ts';

  type Props = {
    authenticator: Authenticator;
    error?: string;
    message?: string;
  };

  let { authenticator, error, message }: Props = $props();
</script>

<AccessScreen
  title="Cadastre o autenticador"
  text="Leia o QR code com o aplicativo autenticador."
  compact
>
  <AuthenticatorKey {authenticator} />
  <AccessForm action="?/authenticator" submit="Concluir" {message}>
    <input type="hidden" name="uri" value={authenticator.uri} />
    <CodeField label="Código que apareceu no aplicativo" {error} />
  </AccessForm>
</AccessScreen>
