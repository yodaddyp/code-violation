import { readdirSync, existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { ESLint } from 'eslint';
import { describe, expect, it, vi } from 'vitest';
import type { CodeViolationOptions } from '../src/index.ts';
import { createExportedConfigEslint, repositoryRoot } from './eslint-helpers.ts';

const fixturesDirectory = path.join(repositoryRoot, 'tests', 'fixtures');
const snapshotPath = path.join(repositoryRoot, 'tests', 'rules.snapshot.json');
const reactSnapshotPath = path.join(repositoryRoot, 'tests', 'rules-react.snapshot.json');

const pluginPrefixes: Record<string, string> = {
  eslint: '',
  'typescript-eslint': '@typescript-eslint/',
  'code-violation': 'code-violation/',
  'eslint-react': '@eslint-react/',
};

const snapshotReviewInstruction = [
  'The resolved rules changed.',
  'Review each change in the diff below.',
  'Add or update a decision record in docs/decisions/ for each added, removed or changed rule.',
  'Then update the snapshot with "npm run test -- -u".',
].join(' ');

function ruleIdFromFolderName(folderName: string): string {
  const [plugin, ruleName] = folderName.split('--', 2);
  if (plugin === undefined || ruleName === undefined) {
    throw new Error(`Fixture folder "${folderName}" must be named <plugin>--<rule-name>.`);
  }
  const prefix = pluginPrefixes[plugin] ?? `${plugin}/`;
  return `${prefix}${ruleName}`;
}

function createEslintForFixture(filePath: string): Promise<ESLint> {
  return createExportedConfigEslint({ react: filePath.endsWith('.tsx') });
}

function fixturePath(folderName: string, baseName: string): string | undefined {
  return ['.ts', '.tsx'].map((extension) => path.join(fixturesDirectory, folderName, `${baseName}${extension}`)).find(existsSync);
}

async function reportedRuleIds(filePath: string): Promise<string[]> {
  const eslint = await createEslintForFixture(filePath);
  const [result] = await eslint.lintFiles([filePath]);
  return (result?.messages ?? []).map((message) => message.ruleId).filter((ruleId) => ruleId !== null);
}

interface ExpectedReports {
  message: string;
  lines: number[];
}

function isExpectedReports(value: unknown): value is ExpectedReports {
  return (
    typeof value === 'object' &&
    value !== null &&
    'message' in value &&
    'lines' in value &&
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
  const eslint = await createEslintForFixture(filePath);
  const [result] = await eslint.lintFiles([filePath]);
  return (result?.messages ?? [])
    .filter((message) => message.ruleId === ruleId)
    .map(({ message, line }) => ({ message, line }));
}

async function resolvedRulesSortedById(options: CodeViolationOptions, filePath: string): Promise<string> {
  const eslint = await createExportedConfigEslint(options);
  const config = await eslint.calculateConfigForFile(filePath);
  const rules = Object.entries(config?.rules ?? {}).toSorted(([a], [b]) => a.localeCompare(b));
  return `${JSON.stringify(Object.fromEntries(rules), undefined, 2)}\n`;
}

async function expectResolvedRulesToMatchSnapshot(
  options: CodeViolationOptions,
  filePath: string,
  expectedPath: string,
): Promise<void> {
  const resolved = await resolvedRulesSortedById(options, filePath);
  try {
    await expect(resolved).toMatchFileSnapshot(expectedPath);
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new Error(`${snapshotReviewInstruction}\n\n${detail}`, { cause: error });
  }
}

interface PackageManifest {
  dependencies: string[];
  devDependencies: string[];
  peerDependencies: string[];
  optionalPeerDependencies: string[];
}

function fieldOf(value: unknown, name: string): unknown {
  return typeof value === 'object' && value !== null ? Reflect.get(value, name) : undefined;
}

function dependencyNames(value: unknown): string[] {
  return typeof value === 'object' && value !== null ? Object.keys(value) : [];
}

function readPackageManifest(): PackageManifest {
  const manifest: unknown = JSON.parse(readFileSync(path.join(repositoryRoot, 'package.json'), 'utf8'));
  const peerDependenciesMeta = fieldOf(manifest, 'peerDependenciesMeta');
  return {
    dependencies: dependencyNames(fieldOf(manifest, 'dependencies')),
    devDependencies: dependencyNames(fieldOf(manifest, 'devDependencies')),
    peerDependencies: dependencyNames(fieldOf(manifest, 'peerDependencies')),
    optionalPeerDependencies: dependencyNames(peerDependenciesMeta).filter(
      (name) => fieldOf(fieldOf(peerDependenciesMeta, name), 'optional') === true,
    ),
  };
}

describe('codeViolation()', () => {
  it('resolves the same rules as the snapshot', async () => {
    await expectResolvedRulesToMatchSnapshot({}, path.join(repositoryRoot, 'src', 'index.ts'), snapshotPath);
  });

  it('does not load the React plugins without the react option', async () => {
    const eslint = await createExportedConfigEslint();
    const config = await eslint.calculateConfigForFile(path.join(repositoryRoot, 'src', 'component.tsx'));
    const pluginNames = Object.keys(config?.plugins ?? {});
    expect(pluginNames).not.toContain('@eslint-react');
    expect(pluginNames).not.toContain('react-hooks');
    expect(pluginNames).not.toContain('jsx-a11y-x');
  });

  it('names the package to install when a React plugin is missing', async () => {
    vi.resetModules();
    vi.doMock('eslint-plugin-react-hooks', () => {
      throw new Error('Cannot find package');
    });
    try {
      const { default: codeViolationWithMissingPlugin } = await import('../src/index.ts');
      await expect(codeViolationWithMissingPlugin({ react: true })).rejects.toThrow(
        'Install eslint-plugin-react-hooks to use codeViolation({ react: true }).',
      );
    } finally {
      vi.doUnmock('eslint-plugin-react-hooks');
      vi.resetModules();
    }
  });

  it('resolves the same rules as the React snapshot for a tsx file', async () => {
    await expectResolvedRulesToMatchSnapshot(
      { react: true },
      path.join(repositoryRoot, 'src', 'component.tsx'),
      reactSnapshotPath,
    );
  });

  describe.each(readdirSync(fixturesDirectory))('%s', (folderName) => {
    const ruleId = ruleIdFromFolderName(folderName);
    const mustReport = fixturePath(folderName, 'must-report') ?? '';
    const mustNotReport = fixturePath(folderName, 'must-not-report') ?? '';

    it.runIf(existsSync(mustReport))(`reports ${ruleId} on the must-report fixture`, async () => {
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

    it.runIf(existsSync(mustNotReport))(`does not report ${ruleId} on the must-not-report fixture`, async () => {
      expect(await reportedRuleIds(mustNotReport)).not.toContain(ruleId);
    });
  });
});

describe('package.json', () => {
  const manifest = readPackageManifest();
  const isOptionalPeer = (name: string): boolean => manifest.optionalPeerDependencies.includes(name);

  it('lists no peer dependency in dependencies', () => {
    const duplicates = manifest.peerDependencies.filter((name) => manifest.dependencies.includes(name));
    expect(
      duplicates.map((name) => `${name} is a peer dependency. Remove it from dependencies: the consumer installs it.`),
    ).toEqual([]);
  });

  it('lists no required peer dependency in devDependencies', () => {
    const duplicates = manifest.peerDependencies.filter((name) => !isOptionalPeer(name) && manifest.devDependencies.includes(name));
    expect(
      duplicates.map((name) => `${name} is a required peer dependency. Remove it from devDependencies: npm installs required peers by itself.`),
    ).toEqual([]);
  });

  it('lists each optional peer dependency in devDependencies', () => {
    const missing = manifest.optionalPeerDependencies.filter((name) => !manifest.devDependencies.includes(name));
    expect(
      missing.map((name) => `${name} is an optional peer dependency. Add it to devDependencies: npm does not install optional peers, and the tests need it.`),
    ).toEqual([]);
  });
});
