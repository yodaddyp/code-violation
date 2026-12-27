import eslintJs from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

const parseTypeScript = {
  files: ['**/*.ts'],
  languageOptions: { parser: tseslint.parser },
};

export const base = defineConfig(eslintJs.configs.recommended, parseTypeScript);
