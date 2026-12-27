import type { Linter } from 'eslint';
import { createNodeResolver, importX } from 'eslint-plugin-import-x';

const moduleBoundaries: Linter.Config = {
  name: 'code-violation/module-boundaries',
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
    'import-x/no-cycle': ['error', { maxDepth: Infinity }],
    'import-x/no-self-import': 'error',
    'import-x/no-relative-packages': 'error',
    'import-x/no-useless-path-segments': ['error', { commonjs: true }],
    'import-x/no-absolute-path': 'error',
    'import-x/no-extraneous-dependencies': [
      'error',
      {
        devDependencies: [
          'tests/**',
          '**/__tests__/**',
          '**/__mocks__/**',
          '**/*{.,_}{test,spec}.{ts,tsx}',
          '**/*.config.{ts,mts,cts}',
        ],
        optionalDependencies: false,
      },
    ],
    'import-x/no-dynamic-require': 'error',
    'import-x/no-webpack-loader-syntax': 'error',
    'import-x/no-amd': 'error',
    'import-x/no-import-module-exports': ['error', { exceptions: [] }],
  },
};

export default moduleBoundaries;
