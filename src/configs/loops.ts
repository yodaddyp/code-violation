import type { Linter } from 'eslint';

const loops: Linter.Config = {
  name: 'code-violation/loops',
  rules: {
    'array-callback-return': ['error', { allowImplicit: false, checkForEach: true }],
    'guard-for-in': 'error',
    'no-await-in-loop': 'error',
    '@typescript-eslint/no-loop-func': 'error',
    'no-continue': 'error',
    'no-labels': ['error', { allowLoop: false, allowSwitch: false }],
    'no-extra-label': 'error',
    'no-label-var': 'error',
    'no-unreachable-loop': 'error',
  },
};

export default loops;
