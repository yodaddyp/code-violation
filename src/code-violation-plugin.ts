import type { ESLint } from 'eslint';
import { noComments } from './rules/no-comments/no-comments.ts';
import { noInlineArrayCallback } from './rules/no-inline-array-callback/no-inline-array-callback.ts';
import { noInlineRegex } from './rules/no-inline-regex/no-inline-regex.ts';
import { noRenderHook } from './rules/no-render-hook/no-render-hook.ts';
import { noTypeAssertion } from './rules/no-type-assertion/no-type-assertion.ts';
import { noUndefinedPassThrough } from './rules/no-undefined-pass-through/no-undefined-pass-through.ts';
import { singleExport } from './rules/single-export/single-export.ts';

export const codeViolationPlugin: ESLint.Plugin = {
  rules: {
    'no-comments': noComments,
    'no-inline-array-callback': noInlineArrayCallback,
    'no-inline-regex': noInlineRegex,
    'no-render-hook': noRenderHook,
    'no-type-assertion': noTypeAssertion,
    'no-undefined-pass-through': noUndefinedPassThrough,
    'single-export': singleExport,
  },
};
