import type { Rule } from 'eslint';
import * as eslintInternals from 'eslint/use-at-your-own-risk';
import { coreRuleMessages } from './message-registry.ts';
import withAgentMessages from './with-agent-messages.ts';

const eslintCoreRules: { builtinRules: ReadonlyMap<string, Rule.RuleModule> } = eslintInternals;

function coreRule(ruleName: string): Rule.RuleModule {
  const rule = eslintCoreRules.builtinRules.get(ruleName);
  if (rule === undefined) {
    throw new Error(`ESLint has no core rule named "${ruleName}".`);
  }
  return rule;
}

export const coreRuleNames = Object.keys(coreRuleMessages);

export const coreRulesWithAgentMessages = Object.fromEntries(
  Object.entries(coreRuleMessages).map(([ruleName, messages]) => [ruleName, withAgentMessages(coreRule(ruleName), messages)]),
);
