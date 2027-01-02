<script lang="ts">
  import type { Snippet } from 'svelte';

  /** O conteúdo são as ListRow. */
  let { children }: { children: Snippet } = $props();
</script>

<!-- O Safari deixa de anunciar a lista sem marcador, e o role a devolve. -->
<ul role="list">
  {@render children()}
</ul>

<style>
  /* As colunas são da lista, e cada linha as herda por subgrid. */
  ul {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
  }
</style>
