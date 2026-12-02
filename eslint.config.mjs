import { defineConfig, globalIgnores } from 'eslint/config';
import markdown from '@eslint/markdown';
import { configs as airbnb } from 'eslint-config-airbnb-extended/legacy';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import prettier from 'eslint-plugin-prettier/recommended';
import regexp from 'eslint-plugin-regexp';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores([
    'build/**',
    'coverage/**',
    'dist/**',
    '.docusaurus/**',
    '.history/**',
    '.npm/**',
    'env-plugin.js',
    'docusaurus.config.js',
  ]),
  {
    files: ['**/*.{js,mjs,jsx,ts,tsx}'],
    extends: [airbnb.react.recommended, airbnb.react.hooks, prettier],
    languageOptions: { ecmaVersion: 'latest', globals: globals.browser },
    plugins: { regexp },
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
      'react/prop-types': 'off',
      'react/jsx-filename-extension': [
        'warn',
        { extensions: ['.js', '.jsx', '.ts', '.tsx'] },
      ],
      'react/jsx-props-no-spreading': 'off',
      'react/destructuring-assignment': 'warn',
      'react-hooks/rules-of-hooks': 'warn',
      'react-hooks/exhaustive-deps': 'warn',
      'import/no-unresolved': 'off',
      'import/extensions': 'off',
      'regexp/no-unused-capturing-group': 'error',
      'regexp/no-useless-backreference': 'error',
    },
  },
  {
    files: ['*.js'],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.recommended],
  },
  markdown.configs.processor,
  {
    files: ['**/*.md/**/*.{js,jsx,ts,tsx}'],
    rules: { 'no-unused-vars': 'off', 'no-undef': 'off' },
  },
]);
