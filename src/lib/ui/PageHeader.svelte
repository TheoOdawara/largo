<script lang="ts">
  import ThemeButton from './menu/ThemeButton.svelte';

  let { title }: { title: string } = $props();
</script>

<!-- No computador, o botão de tema fica no menu lateral. -->
<header>
  <h1>{title}</h1>
  <div><ThemeButton /></div>
</header>

<style>
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
    min-block-size: var(--size-control);
  }

  div {
    display: none;
  }

  @media (width <= 760px) {
    div {
      display: block;
    }
  }
</style>
