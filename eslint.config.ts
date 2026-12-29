import { codeViolation } from './src/index.ts';

const filesThatHandleMutableEstreeNodes = ['src/rules/**/*.ts'];

export default [
  { ignores: ['dist/', 'tests/fixtures/'] },
  ...(await codeViolation()),
  {
    files: filesThatHandleMutableEstreeNodes,
    rules: {
      'functional/immutable-data': 'off',
      'functional/prefer-immutable-types': 'off',
    },
  },
];
