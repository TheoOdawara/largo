/** Cor absoluta, como `rgb(0 0 0)`. A relativa, como `oklch(from var(--color-action) …)`, passa. */
const absoluteColor = /\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\((?!\s*from\b)/i;

/** Primitivo, como `var(--orange-500)`. */
const primitive = /var\(\s*--[a-z]+-\d{2,3}\b/;

/** @type {import('stylelint').Config} */
export default {
  plugins: ['stylelint-plugin-use-baseline'],
  rules: {
    'declaration-no-important': true,
    'color-no-hex': true,
    'color-named': 'never',
    'declaration-property-value-disallowed-list': { '/.*/': [absoluteColor, primitive] },
    // O que falta em algum navegador atual só entra dentro de @supports.
    'plugin/use-baseline': [true, { available: 'newly' }],
  },
  overrides: [
    { files: ['**/*.svelte'], customSyntax: 'postcss-html' },
    {
      files: ['src/lib/styles/tokens.css'],
      rules: {
        'color-no-hex': null,
        'color-named': null,
        'declaration-property-value-disallowed-list': null,
      },
    },
  ],
};
