import type { ESLint } from 'eslint';
import { noComments } from './rules/no-comments/no-comments.ts';
import { noInlineRegex } from './rules/no-inline-regex/no-inline-regex.ts';
import { noRenderHook } from './rules/no-render-hook/no-render-hook.ts';
import { singleExport } from './rules/single-export/single-export.ts';

export const codeViolationPlugin: ESLint.Plugin = {
  rules: {
    'no-comments': noComments,
    'no-inline-regex': noInlineRegex,
    'no-render-hook': noRenderHook,
    'single-export': singleExport,
  },
};
