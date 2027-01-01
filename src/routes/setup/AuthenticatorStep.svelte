<script lang="ts">
  import AccessForm from '#lib/access/components/AccessForm.svelte';
  import AccessScreen from '#lib/access/components/AccessScreen.svelte';
  import CodeField from '#lib/access/components/CodeField.svelte';
  import type { QrCode } from '#lib/access/server/qr-code.ts';
  import Button from '#lib/ui/Button.svelte';
  import { showToast } from '#lib/ui/feedback/toast.svelte.ts';

  type Props = {
    authenticator: { uri: string; key: string; qrCode: QrCode };
    error?: string;
    message?: string;
  };

  let { authenticator, error, message }: Props = $props();

  async function copyKey() {
    await navigator.clipboard.writeText(authenticator.key);
    showToast('Chave copiada.');
  }
</script>

<AccessScreen
  title="Cadastre o autenticador"
  text="Leia o QR code com o aplicativo autenticador."
  compact
>
  <div>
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
    <Button variant="quiet" onclick={copyKey}>Copiar a chave</Button>
  </div>
  <AccessForm action="?/authenticator" submit="Concluir" {message}>
    <input type="hidden" name="uri" value={authenticator.uri} />
    <CodeField label="Código que apareceu no aplicativo" {error} />
  </AccessForm>
</AccessScreen>

<style>
  div {
    display: grid;
    justify-items: center;
    gap: var(--space-2);
  }

  svg {
    inline-size: 12rem;
    block-size: 12rem;
    border-radius: var(--radius-control);
  }
</style>
