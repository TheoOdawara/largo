<script lang="ts">
  import TextField from '#lib/ui/form/TextField.svelte';

  let { label, error }: { label: string; error?: string } = $props();
</script>

<!-- O foco já vem nele, porque é o único campo do passo. -->
<TextField {label} {error} name="code" variant="code" enterkeyhint="go" required autofocus />
