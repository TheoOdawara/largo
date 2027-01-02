<script lang="ts">
  import AccessForm from '#lib/access/components/AccessForm.svelte';
  import Button from '#lib/ui/Button.svelte';
  import Dialog from '#lib/ui/feedback/Dialog.svelte';
  import type { PageProps } from './$types';

  type Props = Pick<PageProps, 'form'> & { id: string; onclosed: () => void };

  let { id, form, onclosed }: Props = $props();

  let sending = $state(false);
</script>

<Dialog
  {id}
  {onclosed}
  title="Sair de todos os aparelhos?"
  text="Você vai precisar entrar de novo em cada um."
>
  <AccessForm id="{id}-form" action="?/signOutAll" message={form?.message} bind:sending />
  {#snippet action()}
    <Button type="submit" form="{id}-form" disabled={sending}>Sair de todos</Button>
  {/snippet}
</Dialog>
