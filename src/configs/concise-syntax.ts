import type { Linter } from 'eslint';

const conciseSyntax: Linter.Config = {
  name: 'code-violation/concise-syntax',
  rules: {
    'operator-assignment': ['error', 'always'],
    'prefer-object-spread': 'error',
    'prefer-exponentiation-operator': 'error',
    'object-shorthand': ['error', 'always', { ignoreConstructors: false, avoidQuotes: true }],
    'no-useless-computed-key': 'error',
    'no-useless-rename': [
      'error',
      {
        ignoreDestructuring: false,
        ignoreImport: false,
        ignoreExport: false,
      },
    ],
    'no-object-constructor': 'error',
  },
};

export default conciseSyntax;
