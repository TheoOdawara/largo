import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import svelte from 'eslint-plugin-svelte';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

export default defineConfig(
  includeIgnoreFile(`${import.meta.dirname}/.gitignore`),
  { ignores: ['docs/'] },
  js.configs.recommended,
  ts.configs.recommendedTypeChecked,
  svelte.configs.recommended,
  prettier,
  svelte.configs.prettier,
  {
    languageOptions: {
      parserOptions: { projectService: true },
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      // O TypeScript já aponta nome que não existe.
      'no-undef': 'off',
    },
  },
  {
    files: ['**/*.svelte', '**/*.svelte.ts'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        extraFileExtensions: ['.svelte'],
        parser: ts.parser,
      },
    },
  },
  {
    // O logo e o samurai são arquivos do repositório, incluídos no build. Ninguém de fora os altera.
    files: ['src/lib/ui/brand/Logo.svelte', 'src/lib/ui/brand/Samurai.svelte'],
    rules: { 'svelte/no-at-html-tags': 'off' },
  },
);
