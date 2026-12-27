import type { ESLint } from 'eslint';
import { noComments } from './rules/no-comments/no-comments.ts';

export const codeViolationPlugin: ESLint.Plugin = {
  rules: { 'no-comments': noComments },
};
