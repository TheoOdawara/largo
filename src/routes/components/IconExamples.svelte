<script lang="ts">
  import Icon from '#lib/ui/Icon.svelte';
  import { iconNames } from '#lib/ui/icons.ts';
</script>

<section>
  <h2>Ícones</h2>
  <ul role="list">
    {#each iconNames as name (name)}
      <li><Icon {name} /><code>{name}</code></li>
    {/each}
  </ul>
</section>

<style>
  section {
    display: grid;
    gap: var(--space-4);
  }

  ul {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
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
