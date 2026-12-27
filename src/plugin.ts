import type { ESLint } from 'eslint';
import noComments from './rules/no-comments/no-comments.ts';

const codeViolationPlugin: ESLint.Plugin = {
  rules: { 'no-comments': noComments },
};

export default codeViolationPlugin;
