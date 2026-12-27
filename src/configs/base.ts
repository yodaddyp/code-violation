import eslintJs from '@eslint/js';
import type { Linter } from 'eslint';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import { coreRuleNames } from '../agent-messages/core-rules.ts';
import replacePlugin from '../agent-messages/replace-plugin.ts';
import typescriptEslintMessages from '../agent-messages/typescript-eslint-messages.ts';
import withPluginAgentMessages from '../agent-messages/with-plugin-agent-messages.ts';
import { codeViolationPlugin } from '../plugin.ts';

const customRules = {
  plugins: { 'code-violation': codeViolationPlugin },
  rules: { 'code-violation/no-comments': 'error' },
} as const;

function severityAndOptionsOf(ruleName: string): Linter.RuleEntry {
  const entry = eslintJs.configs.recommended.rules[ruleName as keyof typeof eslintJs.configs.recommended.rules];
  if (entry === undefined) {
    throw new Error(`The ESLint recommended preset does not set the rule "${ruleName}".`);
  }
  return entry;
}

const coreRulesWithAgentMessages = {
  plugins: { 'code-violation': codeViolationPlugin },
  rules: Object.fromEntries(
    coreRuleNames.flatMap((ruleName) => [
      [ruleName, 'off'],
      [`code-violation/${ruleName}`, severityAndOptionsOf(ruleName)],
    ]),
  ),
} satisfies Linter.Config;

const typescriptEslintWithAgentMessages = replacePlugin(
  tseslint.configs.strictTypeChecked,
  '@typescript-eslint',
  withPluginAgentMessages(tseslint.plugin, typescriptEslintMessages),
);

export const base = defineConfig(
  eslintJs.configs.recommended,
  typescriptEslintWithAgentMessages,
  coreRulesWithAgentMessages,
  customRules,
);
