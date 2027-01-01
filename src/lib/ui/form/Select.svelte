<script lang="ts">
  import type { HTMLSelectAttributes } from 'svelte/elements';
  import Icon from '../Icon.svelte';
  import Field from './Field.svelte';

  /** O conteúdo são os <option>. */
  type Props = Omit<HTMLSelectAttributes, 'id' | 'value'> & {
    label: string;
    value?: string;
    error?: string;
  };

  let { label, error, value = $bindable(), children, ...attributes }: Props = $props();

  const id = $props.id();
</script>

<Field {id} {label} {error}>
  <div>
    <select
      {id}
      bind:value
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
      {...attributes}
    >
      {@render children?.()}
    </select>
    <span><Icon name="chevron-right" /></span>
  </div>
</Field>

<style>
  div {
    display: grid;
    align-items: center;
  }

  select,
  span {
    grid-area: 1 / 1;
  }

  select {
    appearance: none;
    padding-inline-end: var(--space-8);
    text-overflow: ellipsis;
    cursor: pointer;
  }

  span {
    justify-self: end;
    margin-inline-end: var(--space-2);
    color: var(--color-text-muted);
    rotate: 90deg;
    pointer-events: none;
    transition: rotate var(--duration) var(--ease-out);
  }

  /* Onde o navegador deixa, a lista aberta segue o app. Nos outros, aparece a do sistema. */
  @supports (appearance: base-select) and selector(::picker(select)) and selector(::picker-icon) {
    select,
    select::picker(select) {
      appearance: base-select;
    }

    select {
      align-items: center;
    }

    select::picker-icon {
      display: none;
    }

    select:open + span {
      rotate: -90deg;
    }

    select::picker(select) {
      position-area: block-end;
      position-try-fallbacks: none;
      /* Cinco opções de 44 px e as margens internas; o resto rola. */
      max-block-size: calc(5 * var(--size-control) + 2 * var(--space-1));
      margin-block-start: var(--space-1);
      padding: var(--space-1);
      border: 1px solid var(--color-line);
      border-radius: var(--radius-control);
      background: var(--color-surface);
      color: var(--color-text);
      box-shadow: var(--shadow-float);
    }

    select :global(option) {
      align-items: center;
      min-block-size: var(--size-control);
      padding-inline: var(--space-2);
      border-radius: calc(var(--radius-control) - var(--space-1));

      &:is(:hover, :focus-visible) {
        background: var(--color-selected);
      }

      &:focus-visible {
        outline-offset: -3px;
      }
    }
  }
</style>
