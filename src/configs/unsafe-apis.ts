import type { Linter } from 'eslint';

const unsafeApis: Linter.Config = {
  name: 'code-violation/unsafe-apis',
  rules: {
    'no-eval': 'error',
    'no-script-url': 'error',
    'no-proto': 'error',
    'no-caller': 'error',
    'no-extend-native': 'error',
    'no-iterator': 'error',
    'no-alert': 'error',
    'no-console': 'error',
    'no-void': 'error',
  },
};

export default unsafeApis;
