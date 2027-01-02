import adapter from '@sveltejs/adapter-vercel';
import { withPwa } from '@vite-pwa/sveltekit';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [
    withPwa(
      {
        adapter: adapter({ regions: ['gru1'] }),
        // O SvelteKit acrescenta o nonce dos scripts dele a cada resposta.
        csp: {
          directives: {
            'default-src': ['self'],
            'script-src': ['self'],
            'style-src': ['self'],
            // O Svelte escreve o atributo style no HTML.
            'style-src-attr': ['unsafe-inline'],
            'object-src': ['none'],
            'base-uri': ['none'],
            'form-action': ['self'],
            'frame-ancestors': ['none'],
          },
        },
      },
      {
        strategies: 'buildSW',
        filename: 'service-worker.js',
        // O registro fica em src/lib/offline/updates.ts, e o manifesto, em static/.
        injectRegister: false,
        manifest: false,
        // A tela sem conexão vem do servidor, e cada build guarda a sua.
        additionalManifestEntries: [{ url: '/offline', revision: Date.now().toString() }],
        buildSW: {
          swSrc: 'src/lib/offline/service-worker.ts',
          globPatterns: ['client/_app/immutable/**/*.{js,css,svg,woff2}'],
          modifyURLPrefix: { 'client/': '/' },
          // O nome já traz o hash do conteúdo.
          dontCacheBustURLsMatching: /^\/_app\/immutable\//,
        },
      },
    ),
  ],
  build: {
    // O CSS vai ao navegador como foi escrito, sem conversão para versões antigas.
    cssTarget: 'esnext',
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['src/**/*.test.ts'],
          exclude: ['src/**/*.db.test.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'database',
          include: ['src/**/*.db.test.ts'],
          globalSetup: 'src/lib/server/database/__tests__/setup.ts',
        },
      },
    ],
  },
});
