import eslintReact from '@eslint-react/eslint-plugin';
import { defineConfig } from 'eslint/config';
import type { Linter } from 'eslint';
import jsxA11y from 'eslint-plugin-jsx-a11y-x';
import reactHooks from 'eslint-plugin-react-hooks';

const reactFiles = ['**/*.tsx'];

const reactHooksRulesThatEslintReactRepeats = [
  'error-boundaries',
  'exhaustive-deps',
  'purity',
  'rules-of-hooks',
  'set-state-in-effect',
  'set-state-in-render',
  'static-components',
  'unsupported-syntax',
  'use-memo',
];

function isWarning(entry: Readonly<Linter.RuleEntry>): boolean {
  const severity = typeof entry === 'object' ? entry[0] : entry;
  return severity === 'warn' || severity === 1;
}

function promoteWarningToError(entry: Readonly<Linter.RuleEntry>): Linter.RuleEntry {
  const options: unknown[] = typeof entry === 'object' ? entry.slice(1) : [];
  return ['error', ...options];
}

function toPromotedRuleEntries([ruleId, entry]: readonly [string, Linter.RuleEntry | undefined]): [string, Linter.RuleEntry][] {
  return entry === undefined ? [] : [[ruleId, isWarning(entry) ? promoteWarningToError(entry) : entry]];
}

function withWarningsAsErrors(config: Readonly<Linter.Config>): Linter.Config {
  const rules = Object.fromEntries(Object.entries(config.rules ?? {}).flatMap(toPromotedRuleEntries));
  return { ...config, rules };
}

const toOffRuleEntryWithPrefix =
  (prefix: string) =>
  (ruleName: string): [string, 'off'] => [`${prefix}${ruleName}`, 'off'];

const eslintReactRulesTurnedOff: Linter.Config = {
  rules: Object.fromEntries(reactHooksRulesThatEslintReactRepeats.map(toOffRuleEntryWithPrefix('@eslint-react/'))),
};

const sonarjsRulesThatReactPluginsRepeat = ['jsx-no-leaked-render', 'no-hook-setter-in-body'];

const sonarjsRulesTurnedOff: Linter.Config = {
  rules: Object.fromEntries(sonarjsRulesThatReactPluginsRepeat.map(toOffRuleEntryWithPrefix('sonarjs/'))),
};

const reactHooksRulesTurnedOn: Linter.Config = {
  rules: { 'react-hooks/void-use-memo': 'error' },
};

export const react = defineConfig({
  files: reactFiles,
  extends: [
    withWarningsAsErrors(reactHooks.configs.flat.recommended),
    withWarningsAsErrors(eslintReact.configs['strict-type-checked']),
    withWarningsAsErrors(jsxA11y.configs.strict),
    eslintReactRulesTurnedOff,
    sonarjsRulesTurnedOff,
    reactHooksRulesTurnedOn,
  ],
});
