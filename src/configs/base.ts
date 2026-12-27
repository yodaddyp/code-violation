import eslintJs from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import { codeViolationPlugin } from '../plugin.ts';

const customRules = {
  plugins: { 'code-violation': codeViolationPlugin },
  rules: { 'code-violation/no-comments': 'error' },
} as const;

export const base = defineConfig(eslintJs.configs.recommended, tseslint.configs.strictTypeChecked, customRules);
