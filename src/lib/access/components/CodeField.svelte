<script lang="ts">
  import TextField from '#lib/ui/form/TextField.svelte';

  let { label, error }: { label: string; error?: string } = $props();
</script>

<!--
  O foco já vem nele, porque é o único campo do passo. O autofocus vale ao abrir a página, e o
  focus(), quando o passo muda dentro de um diálogo, que no Safari fica com o foco.
-->
<TextField
  {label}
  {error}
  name="code"
  variant="code"
  enterkeyhint="go"
  required
  autofocus
  {@attach (input: HTMLInputElement) => input.focus()}
/>
