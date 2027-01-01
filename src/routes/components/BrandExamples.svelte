<script lang="ts">
  import Scene from '#lib/ui/brand/Scene.svelte';
</script>

<!-- As três alturas dos desenhos: "Hoje" vazia, a entrada e o primeiro acesso. -->
<Scene>
  <h2>Nada por aqui ainda</h2>
  <p>Seus lançamentos vão aparecer nesta tela.</p>
</Scene>
<div class="pair">
  <div class="tall"><Scene /></div>
  <div class="short"><Scene /></div>
</div>

<style>
  h2 {
    font-size: var(--text-title);
  }

  .pair {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(20rem, 100%), 1fr));
    align-items: start;
    gap: var(--space-4);
  }

  .tall {
    block-size: 19rem;
  }

  .short {
    block-size: 10rem;
  }
</style>
