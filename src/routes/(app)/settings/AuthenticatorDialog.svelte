<script lang="ts">
  import AccessForm from '#lib/access/components/AccessForm.svelte';
  import AuthenticatorKey from '#lib/access/components/AuthenticatorKey.svelte';
  import CodeField from '#lib/access/components/CodeField.svelte';
  import Button from '#lib/ui/Button.svelte';
  import Dialog from '#lib/ui/feedback/Dialog.svelte';
  import { showToast } from '#lib/ui/feedback/toast.svelte.ts';
  import TextField from '#lib/ui/form/TextField.svelte';
  import type { PageProps } from './$types';

  type Props = Pick<PageProps, 'form'> & { id: string; email: string; onclosed: () => void };

  let { id, email, form, onclosed }: Props = $props();

  let dialog: { close: () => void };
  let sending = $state(false);

  /** Só existe no segundo passo, depois da senha certa. */
  const authenticator = $derived(form?.authenticator);

  function finish() {
    dialog.close();
    showToast('Autenticador trocado.');
  }
</script>

<!-- No segundo passo, um toque no fundo perderia o QR code que a pessoa acabou de ler. -->
<Dialog
  bind:this={dialog}
  {id}
  {onclosed}
  title="Trocar o autenticador"
  text={authenticator
    ? 'Leia o QR code com o aplicativo. O autenticador antigo vale até você concluir.'
    : 'Os outros aparelhos vão precisar entrar de novo.'}
  closedby={authenticator ? 'closerequest' : 'any'}
>
  {#if authenticator}
    <AuthenticatorKey {authenticator} />
    <AccessForm
      id="{id}-form"
      action="?/finishAuthenticatorChange"
      message={form?.message}
      bind:sending
      onsuccess={finish}
    >
      <input type="hidden" name="uri" value={authenticator.uri} />
      <CodeField label="Código que apareceu no aplicativo" error={form?.errors?.code} />
    </AccessForm>
  {:else}
    <AccessForm
      id="{id}-form"
      action="?/startAuthenticatorChange"
      message={form?.message}
      bind:sending
    >
      <input type="text" autocomplete="username" value={email} readonly hidden />
      <TextField
        label="Senha"
        name="password"
        type="password"
        autocomplete="current-password"
        enterkeyhint="next"
        required
        error={form?.errors?.password}
      />
    </AccessForm>
  {/if}
  {#snippet action()}
    <Button type="submit" form="{id}-form" disabled={sending}>
      {authenticator ? 'Concluir' : 'Continuar'}
    </Button>
  {/snippet}
</Dialog>
