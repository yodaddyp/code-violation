import type { ESLint } from 'eslint';
import { arrayCallbackName } from '../rules/array-callback-name/array-callback-name.ts';
import { noComments } from '../rules/no-comments/no-comments.ts';
import { noInlineArrayCallback } from '../rules/no-inline-array-callback/no-inline-array-callback.ts';
import { noInlineRegex } from '../rules/no-inline-regex/no-inline-regex.ts';
import { noTypeAssertion } from '../rules/no-type-assertion/no-type-assertion.ts';
import { singleExport } from '../rules/single-export/single-export.ts';

export const codeViolationPlugin: ESLint.Plugin = {
  rules: {
    'array-callback-name': arrayCallbackName,
    'no-comments': noComments,
    'no-inline-array-callback': noInlineArrayCallback,
    'no-inline-regex': noInlineRegex,
    'no-type-assertion': noTypeAssertion,
    'single-export': singleExport,
  },
};
