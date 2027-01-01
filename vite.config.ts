import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [sveltekit({ adapter: adapter() })],
  build: {
    // O CSS vai ao navegador como foi escrito, sem conversão para versões antigas.
    cssTarget: 'esnext',
  },
  test: {
    include: ['src/**/*.test.ts'],
  },
});
