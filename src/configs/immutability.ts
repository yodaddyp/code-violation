import type { Linter } from 'eslint';
import functional from 'eslint-plugin-functional';

const immutableParameters = {
  enforcement: 'None',
  overrides: [
    {
      specifiers: [{ from: 'lib' }, { from: 'package' }],
      options: { ignoreInferredTypes: true, parameters: { enforcement: 'ReadonlyShallow' } },
    },
    {
      specifiers: { from: 'file' },
      options: { ignoreInferredTypes: true, parameters: { enforcement: 'ReadonlyDeep' } },
    },
  ],
};

const typeNamesThatPromiseImmutability = {
  rules: [
    { identifiers: ['^I?Immutable.+'], immutability: 'Immutable', comparator: 'AtLeast' },
    { identifiers: ['^I?ReadonlyDeep.+'], immutability: 'ReadonlyDeep', comparator: 'AtLeast' },
    { identifiers: ['^I?Readonly.+'], immutability: 'ReadonlyShallow', comparator: 'AtLeast' },
    { identifiers: ['^I?Mutable.+'], immutability: 'Mutable', comparator: 'AtMost' },
  ],
};

export const immutability: Linter.Config = {
  name: 'code-violation/immutability',
  plugins: { functional },
  rules: {
    'functional/no-let': ['error', { allowInForLoopInit: false, allowInFunctions: false }],
    'functional/immutable-data': ['error', { ignoreAccessorPattern: ['ref.current', '*Ref.current'] }],
    'functional/prefer-immutable-types': ['error', immutableParameters],
    'functional/type-declaration-immutability': ['error', typeNamesThatPromiseImmutability],
    'unicorn/no-useless-recursion': 'off',
  },
};
