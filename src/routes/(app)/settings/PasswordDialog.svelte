<script lang="ts">
  import AccessForm from '#lib/access/components/AccessForm.svelte';
  import Button from '#lib/ui/Button.svelte';
  import Dialog from '#lib/ui/feedback/Dialog.svelte';
  import { showToast } from '#lib/ui/feedback/toast.svelte.ts';
  import TextField from '#lib/ui/form/TextField.svelte';
  import type { PageProps } from './$types';

  type Props = Pick<PageProps, 'form'> & { id: string; email: string; onclosed: () => void };

  let { id, email, form, onclosed }: Props = $props();

  let dialog: { close: () => void };
  let sending = $state(false);

  function finish() {
    dialog.close();
    showToast('Senha trocada.');
  }
</script>

<Dialog
  bind:this={dialog}
  {id}
  {onclosed}
  title="Trocar a senha"
  text="Os outros aparelhos vão precisar entrar de novo."
>
  <AccessForm
    id="{id}-form"
    action="?/changePassword"
    message={form?.message}
    bind:sending
    onsuccess={finish}
  >
    <!-- Diz ao gerenciador de senhas de qual conta é a senha nova. -->
    <input type="text" autocomplete="username" value={email} readonly hidden />
    <TextField
      label="Senha atual"
      name="currentPassword"
      type="password"
      autocomplete="current-password"
      enterkeyhint="next"
      required
      error={form?.errors?.currentPassword}
    />
    <TextField
      label="Senha nova"
      name="newPassword"
      type="password"
      autocomplete="new-password"
      enterkeyhint="go"
      required
      error={form?.errors?.newPassword}
    />
  </AccessForm>
  {#snippet action()}
    <Button type="submit" form="{id}-form" disabled={sending}>Trocar</Button>
  {/snippet}
</Dialog>
