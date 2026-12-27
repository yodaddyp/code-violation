import coreMessages from './messages/core.ts';
import typescriptEslintMessages from './messages/typescript-eslint.ts';

export type MessagesByRule = Record<string, Record<string, string>>;

export const coreRuleMessages: MessagesByRule = coreMessages;

export const pluginRuleMessages: Record<string, MessagesByRule> = {
  '@typescript-eslint': typescriptEslintMessages,
};
