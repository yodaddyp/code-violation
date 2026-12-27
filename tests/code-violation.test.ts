import { readdirSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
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

async function reportedMessages(filePath: string, ruleId: string): Promise<string[]> {
  const [result] = await createExportedConfigEslint().lintFiles([filePath]);
  return (result?.messages ?? []).filter((message) => message.ruleId === ruleId).map((message) => message.message);
}

function countCommentsInFixture(filePath: string): number {
  return readFileSync(filePath, 'utf8').match(/\/\/|\/\*/g)?.length ?? 0;
}

async function resolvedRulesSortedById(): Promise<string> {
  const config = await createExportedConfigEslint().calculateConfigForFile(join(repoRoot, 'src', 'index.ts'));
  const rules = Object.entries(config?.rules ?? {}).sort(([a], [b]) => a.localeCompare(b));
  return `${JSON.stringify(Object.fromEntries(rules), null, 2)}\n`;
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
    const mustReport = join(fixturesDirectory, folderName, 'must-report.ts');
    const mustNotReport = join(fixturesDirectory, folderName, 'must-not-report.ts');

    it.runIf(existsSync(mustReport))(`reports ${ruleId} on must-report.ts`, async () => {
      expect(await reportedRuleIds(mustReport)).toContain(ruleId);
    });

    const messageFile = join(fixturesDirectory, folderName, 'message.txt');

    it.runIf(existsSync(mustReport) && existsSync(messageFile))(
      `reports ${ruleId} once per comment, each with the exact message`,
      async () => {
        const expectedMessage = readFileSync(messageFile, 'utf8').trim();
        const messages = await reportedMessages(mustReport, ruleId);
        expect(messages).toEqual(Array.from({ length: countCommentsInFixture(mustReport) }, () => expectedMessage));
      },
    );

    it.runIf(existsSync(mustNotReport))(`does not report ${ruleId} on must-not-report.ts`, async () => {
      expect(await reportedRuleIds(mustNotReport)).not.toContain(ruleId);
    });
  });
});
