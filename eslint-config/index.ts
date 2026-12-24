import eslint from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'
import perfectionist from 'eslint-plugin-perfectionist'
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig([
  eslint.configs.recommended,
  tseslint.configs.recommended,
  {
    languageOptions: {
      parserOptions: {
        project: 'tsconfig.json',
      },
    },
    name: '@sergeymakinen/eslint-config',
    plugins: {
      '@stylistic': stylistic,
      perfectionist,
    },
    rules: {
      '@stylistic/padding-line-between-statements': [
        'error',
        {
          blankLine: 'always',
          next: '*',
          prev: ['const', 'let', 'var'],
        },
        {
          blankLine: 'any',
          next: ['const', 'let', 'var'],
          prev: ['const', 'let', 'var'],
        },
        {
          blankLine: 'always',
          next: '*',
          prev: ['export', 'import'],
        },
        {
          blankLine: 'any',
          next: ['export', 'import'],
          prev: ['export', 'import'],
        },
      ],
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      'perfectionist/sort-imports': 'error',
      'perfectionist/sort-objects': [
        'error',
        {
          // Later at-rule wins, so order is deliberate.
          customGroups: [
            {
              elementNamePattern: '^@(container|media|supports)',
              groupName: 'at-rules',
              type: 'unsorted',
            },
          ],
          groups: ['at-rules', 'unknown'],
        },
      ],
    },
  },
  eslintPluginPrettierRecommended,
])
