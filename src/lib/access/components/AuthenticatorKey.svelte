<script lang="ts">
  import type { Authenticator } from '#lib/access/server/authenticator.ts';
  import Button from '#lib/ui/Button.svelte';

  let { authenticator }: { authenticator: Authenticator } = $props();

  let copied = $state(false);

  async function copyKey() {
    await navigator.clipboard.writeText(authenticator.key);
    copied = true;
  }
</script>

<!-- O QR code do autenticador e a chave, para quem está no mesmo celular. -->
<div class="key">
  <!-- Sempre preto no branco, nos dois temas, para a câmera ler. -->
  <svg
    viewBox="-3 -3 {authenticator.qrCode.size + 6} {authenticator.qrCode.size + 6}"
    role="img"
    aria-label="QR code do autenticador"
    shape-rendering="crispEdges"
  >
    <rect x="-3" y="-3" width="100%" height="100%" fill="white" />
    <path d={authenticator.qrCode.path} fill="black" />
  </svg>
  <div class="copy">
    <Button variant="quiet" onclick={copyKey}>Copiar a chave</Button>
    <!-- Não é um aviso do topo, porque um diálogo aberto deixa a página de fora inerte. -->
    <p role="status">{copied ? 'Chave copiada.' : ''}</p>
  </div>
</div>

<style>
  .key {
    display: grid;
    justify-items: center;
    gap: var(--space-2);
  }

  svg {
    inline-size: 12rem;
    block-size: 12rem;
    border-radius: var(--radius-control);
  }

  .copy {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    column-gap: var(--space-2);
  }

  p {
    color: var(--color-success);

    /* Vazio, ele só existe para o leitor de tela anunciar a mensagem que chegar. */
    &:empty {
      position: absolute;
    }
  }
</style>
