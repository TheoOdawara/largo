<script lang="ts">
  import ThemeButton from '#lib/ui/menu/ThemeButton.svelte';
  import ButtonExamples from './ButtonExamples.svelte';
  import FeedbackExamples from './FeedbackExamples.svelte';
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
  <div class="columns">
    <div><ButtonExamples /><FormExamples /></div>
    <div><ListExamples /></div>
    <div><FeedbackExamples /></div>
    <div><IconExamples /></div>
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

  .columns {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(20rem, 100%), 1fr));
    align-items: start;
    gap: var(--space-4);

    & > div {
      display: grid;
      gap: var(--space-4);
      min-inline-size: 0;
    }
  }
</style>
