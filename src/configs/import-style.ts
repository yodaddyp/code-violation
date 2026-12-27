import type { Linter } from 'eslint';
import { createNodeResolver, importX } from 'eslint-plugin-import-x';

const importStyle: Linter.Config = {
  name: 'code-violation/import-style',
  plugins: { 'import-x': importX },
  settings: {
    'import-x/extensions': ['.ts', '.tsx', '.cts', '.mts', '.js', '.jsx', '.cjs', '.mjs'],
    'import-x/external-module-folders': ['node_modules', 'node_modules/@types'],
    'import-x/parsers': { '@typescript-eslint/parser': ['.ts', '.tsx', '.cts', '.mts'] },
    'import-x/resolver-next': [
      createNodeResolver({
        extensions: ['.ts', '.tsx', '.cts', '.mts', '.js', '.jsx', '.cjs', '.mjs', '.json'],
        extensionAlias: {
          '.js': ['.ts', '.tsx', '.js'],
          '.mjs': ['.mts', '.mjs'],
          '.cjs': ['.cts', '.cjs'],
        },
      }),
    ],
  },
  rules: {
    'import-x/first': 'error',
    'import-x/newline-after-import': 'error',
    'import-x/order': ['error', { groups: [['builtin', 'external', 'internal']] }],
    'import-x/no-duplicates': 'error',
    'import-x/no-named-default': 'error',
    'import-x/no-named-as-default': 'error',
    'import-x/no-named-as-default-member': 'error',
    'import-x/no-mutable-exports': 'error',
    'import-x/prefer-default-export': 'error',
  },
};

export default importStyle;
