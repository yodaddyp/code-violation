import { readdirSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import eslintJs from '@eslint/js';
import { ESLint, type Linter } from 'eslint';
import { describe, expect, it } from 'vitest';
import applyAgentMessages from '../src/agent-messages/apply-agent-messages.ts';
import { codeViolationPlugin } from '../src/plugin.ts';
import { createExportedConfigEslint, repoRoot } from './eslint-helpers.ts';

const fixturesDirectory = join(repoRoot, 'tests', 'fixtures');
const snapshotPath = join(repoRoot, 'tests', 'rules.snapshot.json');

const pluginPrefixes: Record<string, string> = {
  eslint: '',
  'typescript-eslint': '@typescript-eslint/',
  'code-violation': 'code-violation/',
};

const snapshotReviewInstruction = [
  'The resolved rules changed.',
  'Review each change in the diff below.',
  'Add or update a decision record in docs/decisions/ for each added, removed or changed rule.',
  'Then update the snapshot with "npx vitest run -u".',
].join(' ');

function ruleIdFromFolderName(folderName: string): string {
  const [plugin, ruleName] = folderName.split('--');
  if (plugin === undefined || ruleName === undefined) {
    throw new Error(`Fixture folder "${folderName}" must be named <plugin>--<rule-name>.`);
  }
  const prefix = pluginPrefixes[plugin] ?? `${plugin}/`;
  return `${prefix}${ruleName}`;
}

async function reportedRuleIds(filePath: string): Promise<string[]> {
  const [result] = await createExportedConfigEslint().lintFiles([filePath]);
  return (result?.messages ?? []).flatMap((message) => (message.ruleId === null ? [] : [message.ruleId]));
}

interface ExpectedReports {
  message: string;
  lines: number[];
}

function expectedReportsOf(expectedFile: string): { message: string; line: number }[] {
  const content = JSON.parse(readFileSync(expectedFile, 'utf8')) as ExpectedReports | ExpectedReports[];
  const groups = Array.isArray(content) ? content : [content];
  return groups
    .flatMap(({ message, lines }) => lines.map((line) => ({ message, line })))
    .sort((a, b) => a.line - b.line);
}

async function reportsOfRule(filePath: string, ruleId: string): Promise<{ message: string; line: number }[]> {
  const [result] = await createExportedConfigEslint().lintFiles([filePath]);
  return (result?.messages ?? [])
    .filter((message) => message.ruleId === ruleId)
    .map(({ message, line }) => ({ message, line }));
}

async function resolvedRulesSortedById(): Promise<string> {
  const config = await createExportedConfigEslint().calculateConfigForFile(join(repoRoot, 'src', 'index.ts'));
  const rules = Object.entries(config?.rules ?? {}).sort(([a], [b]) => a.localeCompare(b));
  return `${JSON.stringify(Object.fromEntries(rules), null, 2)}\n`;
}

describe('agent messages', () => {
  it('moves a later config entry of a core rule to the copy with its options', async () => {
    const themeConfig: Linter.Config = { rules: { 'no-cond-assign': ['error', 'always'] } };
    const eslint = new ESLint({
      cwd: repoRoot,
      overrideConfigFile: true,
      overrideConfig: applyAgentMessages([
        { plugins: { 'code-violation': codeViolationPlugin } },
        eslintJs.configs.recommended,
        themeConfig,
      ]),
    });
    const config = await eslint.calculateConfigForFile(join(repoRoot, 'theme-example.js'));
    const ruleIds = Object.keys(config?.rules ?? {}).filter((ruleId) => ruleId.endsWith('no-cond-assign'));
    expect(ruleIds).toEqual(['code-violation/no-cond-assign']);
    expect(config?.rules?.['code-violation/no-cond-assign']).toEqual([2, 'always']);
  });
});

describe('codeViolation()', () => {
  it('resolves the same rules as the snapshot', async () => {
    const resolved = await resolvedRulesSortedById();
    try {
      await expect(resolved).toMatchFileSnapshot(snapshotPath);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      throw new Error(`${snapshotReviewInstruction}\n\n${detail}`, { cause: error });
    }
  });

  describe.each(readdirSync(fixturesDirectory))('%s', (folderName) => {
    const ruleId = ruleIdFromFolderName(folderName);
    const mustReport = join(fixturesDirectory, folderName, 'must-report.ts');
    const mustNotReport = join(fixturesDirectory, folderName, 'must-not-report.ts');

    it.runIf(existsSync(mustReport))(`reports ${ruleId} on must-report.ts`, async () => {
      expect(await reportedRuleIds(mustReport)).toContain(ruleId);
    });

    const expectedFile = join(fixturesDirectory, folderName, 'expected.json');

    const isCustomRule = folderName.startsWith('code-violation--');

    it.runIf(existsSync(mustReport) && (isCustomRule || existsSync(expectedFile)))(
      `reports ${ruleId} on the lines and with the message of expected.json`,
      async () => {
        expect(existsSync(expectedFile), `${folderName} needs an expected.json file.`).toBe(true);
        expect(await reportsOfRule(mustReport, ruleId)).toEqual(expectedReportsOf(expectedFile));
      },
    );

    it.runIf(existsSync(mustNotReport))(`does not report ${ruleId} on must-not-report.ts`, async () => {
      expect(await reportedRuleIds(mustNotReport)).not.toContain(ruleId);
    });
  });
});
