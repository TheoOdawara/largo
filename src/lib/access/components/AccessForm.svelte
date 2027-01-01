<script lang="ts">
  import { enhance } from '$app/forms';
  import type { Snippet } from 'svelte';
  import Button from '#lib/ui/Button.svelte';

  type Props = {
    action: string;
    /** O texto do botão que envia. */
    submit: string;
    /** O que deu errado, quando não é de um campo só. */
    message?: string;
    /** Os campos. */
    children: Snippet;
  };

  let { action, submit, message, children }: Props = $props();

  let sending = $state(false);
</script>

<form
  method="post"
  {action}
  novalidate
  {@attach enhance(() => {
    sending = true;
    return async ({ update }) => {
      await update({ reset: false });
      sending = false;
    };
  })}
>
  {@render children()}
  <p role="alert">{message}</p>
  <Button type="submit" disabled={sending}>{submit}</Button>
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
