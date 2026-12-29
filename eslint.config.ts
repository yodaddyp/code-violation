import { codeViolation } from './src/index.ts';

export default [
  { ignores: ['dist/', 'tests/fixtures/'] },
  ...(await codeViolation()),
  {
    files: ['src/rules/**/*.ts'],
    rules: {
      'functional/immutable-data': 'off',
      'functional/prefer-immutable-types': 'off',
    },
  },
];
