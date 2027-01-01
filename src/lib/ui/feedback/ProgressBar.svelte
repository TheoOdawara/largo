<script lang="ts">
  type Props = {
    label: string;
    value: number;
    max: number;
    /** O valor escrito, como "320 de 500". */
    text: string;
  };

  let { label, value, max, text }: Props = $props();

  const id = $props.id();
</script>

<div>
  <label for={id}>{label}</label>
  <span>{text}</span>
  <progress {id} {value} {max} class={{ over: value > max }}></progress>
</div>

<style>
  div {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: var(--space-2) var(--space-3);
  }

  label {
    font-weight: 600;
  }

  span {
    color: var(--color-text-muted);
  }

  progress {
    --bar: var(--color-action);

    appearance: none;
    grid-column: 1 / -1;
    inline-size: 100%;
    block-size: 0.625rem;
    border: 0;
    border-radius: 1rem;
    background: var(--color-track);
    overflow: hidden;

    &.over {
      --bar: var(--color-danger);
    }

    &::-webkit-progress-bar {
      background: var(--color-track);
    }

    &::-webkit-progress-value {
      border-radius: 1rem;
      background: var(--bar);
    }

    &::-moz-progress-bar {
      border-radius: 1rem;
      background: var(--bar);
    }
  }
</style>
