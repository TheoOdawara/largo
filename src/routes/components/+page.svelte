<script lang="ts">
  import ThemeButton from '#lib/ui/menu/ThemeButton.svelte';
  import IconExamples from './IconExamples.svelte';
</script>

<svelte:head>
  <title>Componentes · LARGO</title>
</svelte:head>

<main>
  <header>
    <h1>Componentes</h1>
    <ThemeButton />
  </header>
  <IconExamples />
</main>

<style>
  main {
    display: grid;
    gap: var(--space-8);
    max-inline-size: 72rem;
    margin-inline: auto;
    padding: var(--space-6) var(--space-4);
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
  }
</style>
