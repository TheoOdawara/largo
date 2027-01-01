<script lang="ts">
  import Button from '#lib/ui/Button.svelte';
  import ProgressBar from '#lib/ui/feedback/ProgressBar.svelte';
  import Checkbox from '#lib/ui/form/Checkbox.svelte';
  import type { IconName } from '#lib/ui/icons.ts';
  import CategoryIcon, { type CategoryColor } from '#lib/ui/list/CategoryIcon.svelte';
  import List from '#lib/ui/list/List.svelte';
  import ListRow from '#lib/ui/list/ListRow.svelte';
  import Panel from '#lib/ui/list/Panel.svelte';

  const categories: { name: string; icon: IconName; color: CategoryColor }[] = [
    { name: 'Moradia', icon: 'house', color: 'blue' },
    { name: 'Mercado', icon: 'cart', color: 'green' },
    { name: 'Educação', icon: 'book', color: 'brown' },
    { name: 'Transporte', icon: 'car', color: 'yellow' },
    { name: 'Lazer', icon: 'ticket', color: 'pink' },
    { name: 'Saúde', icon: 'heart', color: 'teal' },
    { name: 'Outros', icon: 'box', color: 'gray' },
    { name: 'Ganho', icon: 'coin', color: 'orange' },
    { name: 'Evento', icon: 'calendar', color: 'sky' },
  ];
</script>

<Panel title="Contas a pagar">
  {#snippet aside()}2.131,90{/snippet}
  <List>
    <ListRow title="Luz" origin="Moradia" value="142,30" due="Venceu há 3 dias" late>
      {#snippet leading()}<Checkbox label="Pagar Luz" />{/snippet}
    </ListRow>
    <ListRow title="Aluguel" origin="Moradia, todo mês" value="1.500,00" due="Paga em 05/12">
      {#snippet leading()}<Checkbox label="Pagar Aluguel" checked />{/snippet}
    </ListRow>
    <ListRow
      title="Seguro residencial com cobertura contra incêndio e danos elétricos"
      origin="Moradia, 12 parcelas"
      value="1.989,60"
      due="Em 20 dias, 20/01"
    >
      {#snippet leading()}<Checkbox label="Pagar Seguro residencial" />{/snippet}
    </ListRow>
  </List>
</Panel>

<Panel title="Categorias">
  {#snippet aside()}<Button variant="quiet">Ver todas</Button>{/snippet}
  <List>
    {#each categories as { name, icon, color } (name)}
      <ListRow title={name}>
        {#snippet leading()}<CategoryIcon {icon} {color} />{/snippet}
      </ListRow>
    {/each}
  </List>
</Panel>

<Panel title="Sessão">
  <List>
    <ListRow title="Este aparelho" origin="Sai sozinho após 30 dias sem uso">
      {#snippet action()}<Button variant="quiet">Sair</Button>{/snippet}
    </ListRow>
  </List>
</Panel>

<Panel title="Progresso">
  <ProgressBar label="Lazer" value={180} max={400} text="180,00 de 400,00" />
  <ProgressBar label="Mercado" value={620} max={500} text="120,00 acima de 500,00" />
</Panel>
