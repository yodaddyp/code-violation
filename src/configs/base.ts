import type { Linter } from 'eslint';
import eslintJs from '@eslint/js';
import { defineConfig } from 'eslint/config';
import sonarjs from 'eslint-plugin-sonarjs';
import unicorn from 'eslint-plugin-unicorn';
import tseslint from 'typescript-eslint';
import { codeViolationPlugin } from '../code-violation-plugin.ts';

const rulesWithSonarjsDuplicate = {
  'no-delete-var': 'off',
  'no-empty-character-class': 'off',
  'no-fallthrough': 'off',
  'no-useless-catch': 'off',
} as const;

const sonarjsRulesWithEslintDuplicate = {
  'sonarjs/deprecation': 'off',
  'sonarjs/for-loop-increment-sign': 'off',
  'sonarjs/no-array-delete': 'off',
  'sonarjs/no-control-regex': 'off',
  'sonarjs/no-dead-store': 'off',
  'sonarjs/no-duplicate-in-composite': 'off',
  'sonarjs/no-gratuitous-expressions': 'off',
  'sonarjs/no-invalid-regexp': 'off',
  'sonarjs/no-misleading-character-class': 'off',
  'sonarjs/no-regex-spaces': 'off',
  'sonarjs/no-unused-vars': 'off',
  'sonarjs/unused-import': 'off',
} as const;

const arrayMethodOverrides = {
  rules: {
    'unicorn/no-for-each': 'off',
    'unicorn/no-array-reduce': 'off',
    'unicorn/no-array-callback-reference': 'off',
    'unicorn/require-array-sort-compare': 'off',
  },
} satisfies Linter.Config;

const booleanNameOverrides = {
  rules: {
    'unicorn/consistent-boolean-name': ['error', { ignore: ['^where[A-Z]'] }],
  },
} satisfies Linter.Config;

const reactApiNames = {
  rules: {
    'unicorn/name-replacements': ['error', { allowList: { props: true }, replacements: { ref: false } }],
  },
} satisfies Linter.Config;

const kebabCaseFileNames = {
  rules: {
    'unicorn/filename-case': ['error', { case: 'kebabCase' }],
  },
} satisfies Linter.Config;

const pascalCaseComponentFileNames = {
  files: ['**/*.tsx'],
  rules: {
    'unicorn/filename-case': ['error', { case: 'pascalCase', checkDirectories: false }],
  },
} satisfies Linter.Config;

const customRules = {
  plugins: { 'code-violation': codeViolationPlugin },
  rules: {
    'code-violation/array-callback-name': 'error',
    'code-violation/no-comments': 'error',
    'code-violation/no-inline-array-callback': 'error',
    'code-violation/no-inline-regex': 'error',
    'code-violation/single-export': ['error', { style: 'named' }],
  },
} satisfies Linter.Config;

const storybookFileNames = {
  files: ['**/*.stories.{ts,tsx}', '**/.storybook/**'],
  rules: { 'code-violation/single-export': 'off' },
} satisfies Linter.Config;

const sonarjsRulesWithCustomDuplicate = {
  rules: {
    'sonarjs/fixme-tag': 'off',
    'sonarjs/todo-tag': 'off',
  },
} satisfies Linter.Config;

const noInlineConfig = {
  linterOptions: { noInlineConfig: true },
} as const;

export const base = defineConfig(
  eslintJs.configs.recommended,
  tseslint.configs.strictTypeChecked,
  sonarjs.configs.recommended,
  { rules: { ...rulesWithSonarjsDuplicate, ...sonarjsRulesWithEslintDuplicate } },
  unicorn.configs.recommended,
  arrayMethodOverrides,
  booleanNameOverrides,
  reactApiNames,
  kebabCaseFileNames,
  pascalCaseComponentFileNames,
  customRules,
  storybookFileNames,
  sonarjsRulesWithCustomDuplicate,
  noInlineConfig,
);
