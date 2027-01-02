<script module lang="ts">
  /** As cores de categoria de tokens.css. */
  export const categoryColors = [
    'blue',
    'green',
    'brown',
    'yellow',
    'pink',
    'teal',
    'gray',
    'orange',
    'sky',
  ] as const;

  export type CategoryColor = (typeof categoryColors)[number];
</script>

<script lang="ts">
  import Icon from '../Icon.svelte';
  import type { IconName } from '../icons.ts';

  /** O nome da categoria sempre acompanha em texto, e por isso o ícone não tem label. */
  let { icon, color }: { icon: IconName; color: CategoryColor } = $props();
</script>

<span
  style:--category="var(--color-category-{color})"
  style:--category-soft="var(--color-category-{color}-soft)"
>
  <Icon name={icon} />
</span>

<style>
  span {
    display: grid;
    place-items: center;
    flex: none;
    inline-size: 2.5rem;
    block-size: 2.5rem;
    border-radius: var(--space-3);
    background: var(--category-soft);
    color: var(--category);
  }
</style>
