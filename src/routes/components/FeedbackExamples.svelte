<script lang="ts">
  import Button from '#lib/ui/Button.svelte';
  import Dialog from '#lib/ui/feedback/Dialog.svelte';
  import ScreenState from '#lib/ui/feedback/ScreenState.svelte';
  import { showToast } from '#lib/ui/feedback/toast.svelte.ts';
  import TextField from '#lib/ui/form/TextField.svelte';
  import Panel from '#lib/ui/list/Panel.svelte';

  const showUpdate = () =>
    showToast('Há uma versão nova do LARGO.', { label: 'Atualizar', onclick: () => undefined });
</script>

<Panel title="Aviso e diálogo">
  <div>
    <Button onclick={() => showToast('Senha trocada.')}>Mostrar aviso</Button>
    <Button variant="quiet" onclick={showUpdate}>Mostrar aviso com ação</Button>
    <Button variant="danger" commandfor="sign-out" command="show-modal">Sair de todos</Button>
    <Button variant="quiet" commandfor="code" command="show-modal">Digitar o código</Button>
    <Button variant="quiet" commandfor="steps" command="show-modal">Ver os passos</Button>
  </div>
  <Dialog
    id="sign-out"
    title="Sair de todos os aparelhos?"
    text="Você vai precisar entrar de novo em cada um."
  >
    {#snippet action()}
      <Button commandfor="sign-out" command="close">Sair de todos</Button>
    {/snippet}
  </Dialog>
  <Dialog
    id="code"
    title="Digitar o código"
    text="Um toque no fundo não fecha este diálogo."
    closedby="closerequest"
  >
    <TextField label="Código do diálogo" variant="code" />
    {#snippet action()}
      <Button commandfor="code" command="close">Concluir</Button>
    {/snippet}
  </Dialog>
  <Dialog id="steps" title="Instalar o LARGO" cancel={false}>
    <p>Um diálogo sem nada a confirmar tem um botão só.</p>
    {#snippet action()}
      <Button commandfor="steps" command="close">Entendi</Button>
    {/snippet}
  </Dialog>
</Panel>

<Panel title="Tela carregando">
  <ScreenState kind="loading" />
</Panel>

<Panel title="Tela vazia">
  <ScreenState
    kind="empty"
    title="Nada por aqui ainda"
    text="Seus lançamentos vão aparecer nesta tela."
  />
</Panel>

<Panel title="Tela com erro">
  <ScreenState
    kind="error"
    title="Não foi possível conferir seu acesso"
    text="Tente de novo em alguns instantes."
  >
    {#snippet action()}<Button>Tentar de novo</Button>{/snippet}
  </ScreenState>
</Panel>

<Panel title="Tela sem conexão">
  <ScreenState kind="offline" title="Sem conexão." text="Conecte-se à internet para entrar.">
    {#snippet action()}<Button>Tentar de novo</Button>{/snippet}
  </ScreenState>
</Panel>

<style>
  div {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
  }
</style>
