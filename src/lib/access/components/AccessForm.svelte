<script lang="ts">
  import { enhance } from '$app/forms';
  import { refreshAll } from '$app/navigation';
  import type { Snippet } from 'svelte';
  import { isUnsent, SUBMIT_OFFLINE } from '#lib/offline/submit.ts';
  import Button from '#lib/ui/Button.svelte';

  type Props = {
    action: string;
    /** O id que um botão de fora usa para enviar, como o do rodapé de um diálogo. */
    id?: string;
    /** O texto do botão que envia. Sem ele, o botão fica fora do formulário. */
    submit?: string;
    sending?: boolean;
    /** O que deu errado, quando não é de um campo só. */
    message?: string;
    /** Roda quando o envio dá certo, no lugar de mostrar a resposta na página. */
    onsuccess?: () => void;
    /** Os campos. */
    children?: Snippet;
  };

  let {
    action,
    id,
    submit,
    sending = $bindable(false),
    message,
    onsuccess,
    children,
  }: Props = $props();

  let unsent = $state(false);
</script>

<form
  {id}
  method="post"
  {action}
  novalidate
  {@attach enhance(() => {
    sending = true;
    return async ({ result, update }) => {
      // Sem internet, a tela fica como está, com o que foi digitado.
      unsent = isUnsent(result);
      if (result.type === 'success' && onsuccess) {
        onsuccess();
        await refreshAll();
      } else if (!unsent) {
        await update({ reset: false });
      }
      sending = false;
    };
  })}
>
  {@render children?.()}
  <p role="alert">{unsent ? SUBMIT_OFFLINE : message}</p>
  {#if submit}<Button type="submit" disabled={sending}>{submit}</Button>{/if}
</form>

<style>
  form {
    display: grid;
    gap: var(--space-4);
  }

  p {
    color: var(--color-danger);

    /* Vazio, ele só existe para o leitor de tela anunciar a mensagem que chegar. */
    &:empty {
      position: absolute;
    }
  }
</style>
