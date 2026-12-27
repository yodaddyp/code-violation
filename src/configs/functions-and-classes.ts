import type { Linter } from 'eslint';

const functionsAndClasses: Linter.Config = {
  name: 'code-violation/functions-and-classes',
  rules: {
    'arrow-body-style': ['error', 'as-needed', { requireReturnForObjectLiteral: false }],
    'prefer-arrow-callback': ['error', { allowNamedFunctions: false, allowUnboundThis: true }],
    'func-names': 'error',
    '@typescript-eslint/default-param-last': 'error',
    '@typescript-eslint/class-methods-use-this': 'error',
    'max-classes-per-file': ['error', 1],
    'no-constructor-return': 'error',
    '@typescript-eslint/no-empty-function': 'error',
    'grouped-accessor-pairs': 'error',
    'no-promise-executor-return': 'error',
    'new-cap': [
      'error',
      { newIsCap: true, newIsCapExceptions: [], capIsNew: false },
    ],
  },
};

export default functionsAndClasses;
