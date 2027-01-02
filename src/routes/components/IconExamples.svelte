<script lang="ts">
  import Icon from '#lib/ui/Icon.svelte';
  import { iconNames } from '#lib/ui/icons.ts';
  import Panel from '#lib/ui/list/Panel.svelte';
</script>

<Panel title="Ícones">
  <ul role="list">
    {#each iconNames as name (name)}
      <li><Icon {name} /><code>{name}</code></li>
    {/each}
  </ul>
</Panel>

<style>
  ul {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(9rem, 100%), 1fr));
    gap: var(--space-3);
  }

  li {
    display: flex;
    align-items: center;
    gap: var(--space-2);
  }

  code {
    color: var(--color-text-muted);
    font-size: var(--text-sm);
  }
</style>
