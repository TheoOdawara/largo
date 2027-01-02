<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import Field from './Field.svelte';

  type Props = Omit<HTMLInputAttributes, 'id' | 'value'> & {
    label: string;
    value?: string;
    error?: string;
    /** O `code` é o dos números do autenticador: grandes e espaçados. */
    variant?: 'text' | 'code';
  };

  let { label, error, variant = 'text', value = $bindable(''), ...attributes }: Props = $props();

  const id = $props.id();
  const codeAttributes: HTMLInputAttributes = {
    inputmode: 'numeric',
    autocomplete: 'one-time-code',
  };
</script>

<Field {id} {label} {error}>
  <input
    {id}
    class={variant}
    bind:value
    aria-invalid={error ? 'true' : undefined}
    aria-describedby={error ? `${id}-error` : undefined}
    {...variant === 'code' ? codeAttributes : {}}
    {...attributes}
  />
</Field>

<style>
  .code {
    font-size: var(--text-title);
    font-weight: 700;
    letter-spacing: 0.3em;
    text-align: center;
    /* O espaço depois do último número tiraria o código do centro. */
    text-indent: 0.3em;
  }
</style>
