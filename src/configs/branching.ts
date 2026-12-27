import type { Linter } from 'eslint';

const branching: Linter.Config = {
  name: 'code-violation/branching',
  rules: {
    'curly': ['error', 'multi-line'],
    'default-case': 'error',
    'default-case-last': 'error',
    'no-else-return': ['error', { allowElseIf: false }],
    'no-lonely-if': 'error',
    'no-nested-ternary': 'error',
    'no-unneeded-ternary': ['error', { defaultAssignment: false }],
    'consistent-return': 'error',
    'no-lone-blocks': 'error',
    'no-useless-return': 'error',
    'no-cond-assign': ['error', 'always'],
    'no-inner-declarations': ['error', 'functions', { blockScopedFunctions: 'disallow' }],
    'no-unreachable': 'error',
  },
};

export default branching;
