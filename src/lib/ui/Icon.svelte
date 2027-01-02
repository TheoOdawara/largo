<script lang="ts">
  import icons from '#lib/assets/icons.svg';
  import type { IconName } from './icons.ts';

  type Props = {
    name: IconName;
    /** O que o leitor de tela diz. Sem ele, o desenho é só enfeite de um texto ao lado. */
    label?: string;
  };

  let { name, label }: Props = $props();
</script>

<svg role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'}>
  <use href="{icons}#{name}" />
</svg>

<style>
  svg {
    flex: none;
    inline-size: 1.25rem;
    block-size: 1.25rem;
  }
</style>
