import { readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { createExportedConfigEslint, repositoryRoot } from './eslint-helpers.ts';

const fixturesDirectory = path.join(repositoryRoot, 'tests', 'fixtures');
const snapshotPath = path.join(repositoryRoot, 'tests', 'rules.snapshot.json');

const pluginPrefixes: Record<string, string> = {
  eslint: '',
  'typescript-eslint': '@typescript-eslint/',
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

    it.runIf(existsSync(mustNotReport))(`does not report ${ruleId} on must-not-report.ts`, async () => {
      expect(await reportedRuleIds(mustNotReport)).not.toContain(ruleId);
    });
  });
});
