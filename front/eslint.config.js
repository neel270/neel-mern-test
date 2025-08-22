import js from '@eslint/js';
import importPlugin from 'eslint-plugin-import';
import prettierPlugin from 'eslint-plugin-prettier';
import reactPlugin from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    plugins: {
      react: reactPlugin,
      'react-hooks': reactHooks,
      import: importPlugin,
      prettier: prettierPlugin,
    },

    languageOptions: {
      globals: {
        ...globals.browser,
      },
      ecmaVersion: 'latest',
      sourceType: 'module',

      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    settings: {
      react: {
        pragma: 'React',
        version: 'detect',
      },
      'import/internal-regex':
        '^(common|helpers|hooks|store|assets|pages|layouts)/',
      'import/resolver': {
        alias: {
          map: [
            // ['common', './src/common'],
            // ['helpers', './src/helpers'],
            // ['hooks', './src/hooks'],
            // ['store', './src/store'],
            // ['assets', './src/assets'],
            // ['pages', './src/pages'],
            // ['features', './src/store/features'],
            ['@', './src'],
            ['ckeditor5', './node_modules/ckeditor5'],
          ],
          extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
        },
        node: {
          paths: ['src'],
          extensions: ['.js', '.jsx', '.ts', '.tsx', '.json', '.svg'],
        },
      },
    },

    rules: {
      // React rules
      ...reactPlugin.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      eqeqeq: 'error',
      'no-console': ['error', { allow: ['warn', 'error'] }],
      // Prettier integration
      'prettier/prettier': ['error', { endOfLine: 'auto' }],
      'react/jsx-uses-react': 'off',
      'react/react-in-jsx-scope': 'off',
      // Import rules
      'import/no-duplicates': 'error',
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
      'import/no-unresolved': 'error',
      'no-unused-vars': [
        'error',
        {
          varsIgnorePattern: '^React$', // 👈 Ignore unused 'React'
        },
      ],
      // Complexity
      complexity: ['error', 500],
      'max-lines-per-function': ['error', 5000],
    },
  },
];
