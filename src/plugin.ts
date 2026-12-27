import type { ESLint } from 'eslint';
import { coreRulesWithAgentMessages } from './agent-messages/core-rules.ts';
import { noComments } from './rules/no-comments/no-comments.ts';

export const codeViolationPlugin: ESLint.Plugin = {
  rules: { 'no-comments': noComments, ...coreRulesWithAgentMessages },
};
