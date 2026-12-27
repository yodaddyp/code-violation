import type { Linter } from 'eslint';

const variables: Linter.Config = {
  name: 'code-violation/variables',
  rules: {
    '@typescript-eslint/no-shadow': 'error',
    '@typescript-eslint/no-use-before-define': ['error', { functions: true, classes: true, variables: true }],
    'no-undef-init': 'error',
    'no-param-reassign': [
      'error',
      {
        props: true,
        ignorePropertyModificationsFor: ['acc', 'accumulator'],
      },
    ],
    '@typescript-eslint/no-unused-vars': [
      'error',
      { vars: 'all', args: 'after-used', ignoreRestSiblings: true },
    ],
    'no-underscore-dangle': [
      'error',
      {
        allow: [],
        allowAfterThis: false,
        allowAfterSuper: false,
        enforceInMethodNames: true,
      },
    ],
    'camelcase': ['error', { properties: 'never', ignoreDestructuring: false }],
    'one-var': ['error', 'never'],
    'no-multi-assign': 'error',
    'prefer-destructuring': [
      'error',
      {
        VariableDeclarator: { array: false, object: true },
        AssignmentExpression: { array: true, object: false },
      },
      { enforceForRenamedProperties: false },
    ],
    'symbol-description': 'error',
    'strict': ['error', 'never'],
  },
};

export default variables;
