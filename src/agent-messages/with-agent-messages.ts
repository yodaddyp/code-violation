import type { Rule } from 'eslint';

export default function withAgentMessages(rule: Rule.RuleModule, messages: Record<string, string>): Rule.RuleModule {
  const existingMessages = rule.meta?.messages ?? {};
  const unknownMessageIds = Object.keys(messages).filter((messageId) => !(messageId in existingMessages));
  if (unknownMessageIds.length > 0) {
    throw new Error(
      `The rule has no message with the id: ${unknownMessageIds.join(', ')}. Known ids: ${Object.keys(existingMessages).join(', ')}.`,
    );
  }
  return { ...rule, meta: { ...rule.meta, messages: { ...existingMessages, ...messages } } };
}
