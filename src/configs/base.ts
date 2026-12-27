import eslintJs from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export const base = defineConfig(eslintJs.configs.recommended, tseslint.configs.strictTypeChecked);
