<script lang="ts">
  import samurai from '#lib/assets/samurai.svg?raw';
</script>

<!-- O SVG fica dentro da página: em <img>, o Safari ignora o tema escolhido no botão. -->
<div>{@html samurai}</div>

<style>
  div {
    block-size: 100%;
    aspect-ratio: 300 / 244;
  }

  div > :global(svg) {
    block-size: 100%;
    inline-size: 100%;
    /* A sombra sobe além do desenho. */
    overflow: visible;
  }

  /* Na troca de tema, cada cor do desenho passa aos poucos de uma para a outra. */
  div :global(:is([fill], [stroke], stop)) {
    transition-property: fill, stroke, stop-color;
    transition-duration: calc(4 * var(--duration));
  }

  div :global(.wisp) {
    opacity: 0.55;
    transform-origin: 0 0;
  }

  div :global(.gleam) {
    opacity: 0.35;
  }

  @media (prefers-reduced-motion: no-preference) {
    /* No claro a sombra é transparente, e o movimento fica parado para não gastar bateria. */
    div :global(.wisp) {
      animation: wisp 3s ease-out infinite paused;
    }

    :global([data-theme='dark']) div :global(.wisp) {
      animation-play-state: running;
    }

    @media (prefers-color-scheme: dark) {
      :global(:root:not([data-theme])) div :global(.wisp) {
        animation-play-state: running;
      }
    }
  }

  /* Cada fiapo nasce na borda da armadura, sobe e se apaga. */
  @keyframes wisp {
    0% {
      opacity: 0;
      transform: translateY(8px) scale(0.7, 0.15);
    }

    22% {
      opacity: 0.95;
      transform: translateY(2px) scale(1, 0.7) skewX(-4deg);
    }

    60% {
      opacity: 0.6;
      transform: translateY(-9px) scale(0.75, 1.1) skewX(6deg);
    }

    100% {
      opacity: 0;
      transform: translateY(-26px) scale(0.25, 1.25) skewX(-5deg);
    }
  }
</style>
