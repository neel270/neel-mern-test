const js = require('@eslint/js');
const airbnbBase = require('eslint-config-airbnb-base');
const importPlugin = require('eslint-plugin-import');
const nodePlugin = require('eslint-plugin-n');
const prettierPlugin = require('eslint-plugin-prettier');
const globals = require('globals');

module.exports = [
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,
        Atomics: 'readonly',
        SharedArrayBuffer: 'readonly',
      },
    },
    plugins: {
      import: importPlugin,
      node: nodePlugin,
      prettier: prettierPlugin,
    },
    rules: {
      ...airbnbBase.rules,
      eqeqeq: 'error',
      'no-console': 'off',
      'no-var': 'off',
      'prefer-const': 'error',
      //   "no-unused-expressions": "error",
      //   "no-param-reassign": "error",
      //   "no-return-await": "error",
      //   complexity: ["error", 5000],
      //   "max-lines-per-function": ["error", 1500],
      //   "import/no-unresolved": "error",
      //   // Import sorting and grouping
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
          ],
          pathGroups: [
            {
              pattern: '@/**',
              group: 'internal',
            },
          ],
          pathGroupsExcludedImportTypes: ['builtin'],
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
          'newlines-between': 'always',
        },
      ],
      // Prettier integration
      'prettier/prettier': [
        'error',
        {
          endOfLine: 'auto',
        },
      ],
    },
  },

  {
    ignores: [
      'node_modules/',
      'uploads/',
      '*.json',
      '.husky/',
      'jest.config.js',
    ],
  },
];
