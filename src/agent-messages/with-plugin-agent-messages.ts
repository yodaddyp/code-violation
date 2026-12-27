import type { ESLint, Rule } from 'eslint';
import withAgentMessages from './with-agent-messages.ts';

export default function withPluginAgentMessages(
  plugin: ESLint.Plugin,
  messagesByRuleName: Record<string, Record<string, string>>,
): ESLint.Plugin {
  const rules = plugin.rules ?? {};
  const wrappedRules = Object.fromEntries(
    Object.entries(messagesByRuleName).map(([ruleName, messages]) => {
      const rule: Rule.RuleModule | undefined = rules[ruleName];
      if (rule === undefined) {
        throw new Error(`The plugin has no rule named "${ruleName}".`);
      }
      return [ruleName, withAgentMessages(rule, messages)];
    }),
  );
  return { ...plugin, rules: { ...rules, ...wrappedRules } };
}
