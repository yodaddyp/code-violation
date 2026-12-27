import type { Linter } from 'eslint';

const literals: Linter.Config = {
  name: 'code-violation/literals',
  rules: {
    'radix': 'error',
    'prefer-numeric-literals': 'error',
    'prefer-regex-literals': ['error', { disallowRedundantWrapping: true }],
    'no-multi-str': 'error',
    'no-template-curly-in-string': 'error',
    'prefer-template': 'error',
  },
};

export default literals;
