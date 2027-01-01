<script lang="ts">
  import Icon from '../Icon.svelte';
  import IconButton from '../IconButton.svelte';
  import { toggleTheme } from './theme.ts';
</script>

<!-- Os dois ícones vão no HTML e o CSS mostra um, porque o servidor não sabe o tema do aparelho. -->
<IconButton onclick={toggleTheme}>
  <span class="to-dark"><Icon name="moon" label="Mudar para o tema escuro" /></span>
  <span class="to-light"><Icon name="sun" label="Mudar para o tema claro" /></span>
</IconButton>

<style>
  .to-light {
    display: none;
  }

  @media (prefers-color-scheme: dark) {
    :global(:root:not([data-theme])) .to-light {
      display: block;
    }

    :global(:root:not([data-theme])) .to-dark {
      display: none;
    }
  }

  :global([data-theme='dark']) .to-light {
    display: block;
  }

  :global([data-theme='dark']) .to-dark {
    display: none;
  }
</style>
