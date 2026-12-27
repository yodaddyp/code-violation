import { readdirSync, existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { createExportedConfigEslint, repositoryRoot } from './eslint-helpers.ts';

const fixturesDirectory = path.join(repositoryRoot, 'tests', 'fixtures');
const snapshotPath = path.join(repositoryRoot, 'tests', 'rules.snapshot.json');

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
  const [plugin, ruleName] = folderName.split('--', 2);
  if (plugin === undefined || ruleName === undefined) {
    throw new Error(`Fixture folder "${folderName}" must be named <plugin>--<rule-name>.`);
  }
  const prefix = pluginPrefixes[plugin] ?? `${plugin}/`;
  return `${prefix}${ruleName}`;
}

async function reportedRuleIds(filePath: string): Promise<string[]> {
  const [result] = await createExportedConfigEslint().lintFiles([filePath]);
  return (result?.messages ?? []).map((message) => message.ruleId).filter((ruleId) => ruleId !== null);
}

interface ExpectedReports {
  message: string;
  lines: number[];
}

function isExpectedReports(value: unknown): value is ExpectedReports {
  if (typeof value !== 'object' || value === null || !('message' in value) || !('lines' in value)) {
    return false;
  }
  return (
    typeof value.message === 'string' &&
    Array.isArray(value.lines) &&
    value.lines.every((line: unknown) => typeof line === 'number')
  );
}

function readExpectedReports(filePath: string): ExpectedReports {
  const parsed: unknown = JSON.parse(readFileSync(filePath, 'utf8'));
  if (!isExpectedReports(parsed)) {
    throw new Error(`${filePath} must hold { "message": string, "lines": number[] }.`);
  }
  return parsed;
}

async function reportsOfRule(filePath: string, ruleId: string): Promise<{ message: string; line: number }[]> {
  const [result] = await createExportedConfigEslint().lintFiles([filePath]);
  return (result?.messages ?? [])
    .filter((message) => message.ruleId === ruleId)
    .map(({ message, line }) => ({ message, line }));
}

async function resolvedRulesSortedById(): Promise<string> {
  const config = await createExportedConfigEslint().calculateConfigForFile(path.join(repositoryRoot, 'src', 'index.ts'));
  const rules = Object.entries(config?.rules ?? {}).toSorted(([a], [b]) => a.localeCompare(b));
  return `${JSON.stringify(Object.fromEntries(rules), undefined, 2)}\n`;
}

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
    const mustReport = path.join(fixturesDirectory, folderName, 'must-report.ts');
    const mustNotReport = path.join(fixturesDirectory, folderName, 'must-not-report.ts');

    it.runIf(existsSync(mustReport))(`reports ${ruleId} on must-report.ts`, async () => {
      expect(await reportedRuleIds(mustReport)).toContain(ruleId);
    });

    const expectedFile = path.join(fixturesDirectory, folderName, 'expected.json');

    const isCustomRule = folderName.startsWith('code-violation--');

    it.runIf(existsSync(mustReport) && (isCustomRule || existsSync(expectedFile)))(
      `reports ${ruleId} on the lines and with the message of expected.json`,
      async () => {
        expect(existsSync(expectedFile), `${folderName} needs an expected.json file.`).toBe(true);
        const expected = readExpectedReports(expectedFile);
        expect(await reportsOfRule(mustReport, ruleId)).toEqual(
          expected.lines.map((line) => ({ message: expected.message, line })),
        );
      },
    );

    it.runIf(existsSync(mustNotReport))(`does not report ${ruleId} on must-not-report.ts`, async () => {
      expect(await reportedRuleIds(mustNotReport)).not.toContain(ruleId);
    });
  });
});
