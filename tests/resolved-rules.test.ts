import type { Linter } from 'eslint';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { createExportedConfigEslint, repoRoot } from './eslint-helpers.ts';

const snapshotPath = join(repoRoot, 'tests', 'resolved-rules.snapshot.json');

const reviewInstruction = [
  'The resolved rules changed.',
  'Review each change in the diff below.',
  'Add or update a decision record in docs/decisions/ for each added, removed or changed rule.',
  'Then update the snapshot with "npx vitest run -u".',
].join(' ');

async function resolvedRulesSortedById(): Promise<string> {
  const config = (await createExportedConfigEslint().calculateConfigForFile(
    join(repoRoot, 'src', 'index.ts'),
  )) as Linter.Config;
  const rules = Object.entries(config.rules ?? {}).sort(([a], [b]) => a.localeCompare(b));
  return `${JSON.stringify(Object.fromEntries(rules), null, 2)}\n`;
}

it('resolves the same rules as the snapshot', async () => {
  const resolved = await resolvedRulesSortedById();
  try {
    await expect(resolved).toMatchFileSnapshot(snapshotPath);
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new Error(`${reviewInstruction}\n\n${detail}`, { cause: error });
  }
});
