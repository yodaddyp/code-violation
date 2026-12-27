import type { ESLint } from 'eslint';
import { noComments } from './rules/no-comments/no-comments.ts';
import { noInlineRegex } from './rules/no-inline-regex/no-inline-regex.ts';

export const codeViolationPlugin: ESLint.Plugin = {
  rules: { 'no-comments': noComments, 'no-inline-regex': noInlineRegex },
};
