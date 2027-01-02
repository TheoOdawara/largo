<script lang="ts">
  import Button from '#lib/ui/Button.svelte';
  import Icon from '#lib/ui/Icon.svelte';
  import IconButton from '#lib/ui/IconButton.svelte';
  import Panel from '#lib/ui/list/Panel.svelte';
</script>

<Panel title="Botões">
  <div>
    <Button>Principal</Button>
    <Button disabled>Principal desabilitado</Button>
  </div>
  <div>
    <Button variant="quiet">Discreto</Button>
    <Button variant="quiet" disabled>Discreto desabilitado</Button>
  </div>
  <div>
    <Button variant="danger">De perigo</Button>
    <Button variant="danger" disabled>De perigo desabilitado</Button>
  </div>
  <div>
    <IconButton><Icon name="close" label="Fechar" /></IconButton>
    <IconButton disabled><Icon name="close" label="Fechar, desabilitado" /></IconButton>
  </div>
</Panel>

<style>
  div {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-3);
  }
</style>
