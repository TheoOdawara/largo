<script lang="ts">
  import Logo from '#lib/ui/brand/Logo.svelte';
</script>

<svelte:head>
  <title>LARGO</title>
</svelte:head>

<main>
  <h1><Logo /></h1>
  <p>Em construção.</p>
</main>

<style>
  main {
    display: grid;
    place-content: center;
    justify-items: center;
    gap: var(--space-6);
    min-block-size: 100svb;
    padding: max(var(--space-6), env(safe-area-inset-left), env(safe-area-inset-right));
  }

  p {
    color: var(--color-text-muted);
    text-box: trim-both cap alphabetic;
  }
</style>
