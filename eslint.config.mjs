import js from '@eslint/js';
import globals from 'globals';
import jsdoc from 'eslint-plugin-jsdoc';
import google from 'eslint-config-google';

const {
  'require-jsdoc': requireJsdoc,
  ...googleRules
} = google.rules;
delete googleRules['valid-jsdoc'];

export default [
  js.configs.recommended,
  {
    files: ['**/*.js', '**/*.cjs', '**/*.mjs'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser, ...globals.node, ...globals.es2021,
      },
    },
    plugins: {jsdoc},
    rules: {
      ...googleRules,
      'jsdoc/require-jsdoc': requireJsdoc,
    },
  },
];
