import type { Linter } from 'eslint';

const operators: Linter.Config = {
  name: 'code-violation/operators',
  rules: {
    '@typescript-eslint/dot-notation': [
      'error',
      { allowKeywords: true, allowIndexSignaturePropertyAccess: true },
    ],
    'eqeqeq': ['error', 'always', { null: 'ignore' }],
    'yoda': 'error',
    'no-self-compare': 'error',
    'no-sequences': 'error',
    'no-useless-concat': 'error',
    'no-plusplus': 'error',
    'no-bitwise': 'error',
    'no-return-assign': ['error', 'always'],
    'no-unsafe-optional-chaining': ['error', { disallowArithmeticOperators: true }],
    'valid-typeof': ['error', { requireStringLiterals: true }],
  },
};

export default operators;
