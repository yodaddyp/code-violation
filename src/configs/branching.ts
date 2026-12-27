import type { Linter } from 'eslint';

const branching: Linter.Config = {
  name: 'code-violation/branching',
  rules: {
    'curly': ['error', 'multi-line'],
    'default-case': 'error',
    'no-lonely-if': 'error',
    'no-unneeded-ternary': ['error', { defaultAssignment: false }],
    'consistent-return': 'error',
    'no-lone-blocks': 'error',
    'no-cond-assign': ['error', 'always'],
    'no-inner-declarations': ['error', 'functions', { blockScopedFunctions: 'disallow' }],
    'no-unreachable': 'error',
    'unicorn/no-nested-ternary': 'off',
  },
};

export default branching;
