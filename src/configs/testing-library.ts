import testingLibraryPlugin from 'eslint-plugin-testing-library';
import { defineConfig } from 'eslint/config';

const testFiles = ['**/*.test.tsx', '**/*.spec.tsx', '**/__tests__/**/*.tsx'];

export const testingLibrary = defineConfig({
  files: testFiles,
  extends: [testingLibraryPlugin.configs['flat/react']],
  rules: {
    'testing-library/no-debugging-utils': 'off',
    'testing-library/prefer-user-event': 'error',
    'testing-library/render-result-naming-convention': 'off',
    '@typescript-eslint/require-await': 'off',
  },
});
