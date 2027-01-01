<script lang="ts">
  import ThemeButton from '#lib/ui/menu/ThemeButton.svelte';
  import ButtonExamples from './ButtonExamples.svelte';
  import FormExamples from './FormExamples.svelte';
  import IconExamples from './IconExamples.svelte';
  import ListExamples from './ListExamples.svelte';
</script>

<svelte:head>
  <title>Componentes · LARGO</title>
</svelte:head>

<main>
  <header>
    <h1>Componentes</h1>
    <ThemeButton />
  </header>
  <div>
    <ButtonExamples />
    <FormExamples />
    <ListExamples />
    <IconExamples />
  </div>
</main>

<style>
  main {
    display: grid;
    gap: var(--space-4);
    max-inline-size: 90rem;
    margin-inline: auto;
    padding: var(--space-6) var(--space-4);
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
  }

  div {
    columns: 22rem;
    column-gap: var(--space-4);
  }

  div > :global(*) {
    break-inside: avoid;
    margin-block-end: var(--space-4);
  }
</style>
