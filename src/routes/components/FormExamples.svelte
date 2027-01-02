<script lang="ts">
  import Checkbox from '#lib/ui/form/Checkbox.svelte';
  import Select from '#lib/ui/form/Select.svelte';
  import TextField from '#lib/ui/form/TextField.svelte';
  import Panel from '#lib/ui/list/Panel.svelte';
</script>

{#snippet categories()}
  <option>Moradia</option>
  <option>Mercado</option>
  <option>Educação</option>
  <option>Transporte</option>
  <option>Lazer</option>
  <option>Saúde</option>
  <option>Outros</option>
{/snippet}

<Panel title="Formulário">
  <TextField label="E-mail" type="email" autocomplete="off" value="dono@exemplo.com" />
  <TextField
    label="E-mail inválido"
    type="email"
    autocomplete="off"
    value="dono@"
    error="Digite um e-mail válido."
  />
  <TextField label="E-mail desabilitado" type="email" value="dono@exemplo.com" disabled />
  <TextField label="Código" variant="code" value="482913" />

  <Select label="Categoria" value="Mercado">{@render categories()}</Select>
  <Select label="Categoria inválida" value="Outros" error="Escolha outra categoria.">
    {@render categories()}
  </Select>
  <Select label="Categoria desabilitada" value="Lazer" disabled>{@render categories()}</Select>

  <div>
    <Checkbox label="Aberto" />
    <Checkbox label="Concluído" checked />
    <Checkbox label="Aberto, desabilitado" disabled />
    <Checkbox label="Concluído, desabilitado" checked disabled />
  </div>
</Panel>

<style>
  div {
    display: flex;
    gap: var(--space-6);
    padding-block: var(--space-2);
  }
</style>
