import { readdirSync, existsSync, readFileSync, type Dirent } from 'node:fs';
import path from 'node:path';
import type { ESLint, Linter } from 'eslint';
import { describe, expect, it, vi } from 'vitest';
import type { CodeViolationOptions } from '../src/index.ts';
import { createExportedConfigEslint } from './create-exported-config-eslint.ts';
import { repositoryRoot } from './repository-root.ts';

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

function createEslintForFixture(filePath: string, ruleOptionOverrides: readonly Linter.Config[]): Promise<ESLint> {
  return createExportedConfigEslint({ react: filePath.endsWith('.tsx') }, ruleOptionOverrides);
}

function isFileEntry(entry: Readonly<Dirent>): boolean {
  return entry.isFile();
}

function toPathOfEntry(entry: Readonly<Dirent>): string {
  return path.join(entry.parentPath, entry.name);
}

function filesIn(directory: string): string[] {
  return readdirSync(directory, { recursive: true, withFileTypes: true }).filter(isFileEntry).map(toPathOfEntry);
}

function whereStartsWithRelativePrefix(folder: string, prefix: string): (filePath: string) => boolean {
  return (filePath) => path.relative(folder, filePath).startsWith(prefix);
}

const pinnedExpectedFilePattern = /^expected\.(?<fixtureName>.+)\.json$/;

function isPinnedExpectedFile(filePath: string): boolean {
  return pinnedExpectedFilePattern.test(path.basename(filePath));
}

function isFixtureFile(filePath: string): boolean {
  return !isPinnedExpectedFile(filePath);
}

function fixtureFilesStartingWith(folder: string, prefix: string): string[] {
  return filesIn(folder).filter(isFixtureFile).filter(whereStartsWithRelativePrefix(folder, prefix));
}

function toFixtureOfPinnedFile(folder: string): (expectedFile: string) => string | undefined {
  return (expectedFile) => {
    const fixtureName = pinnedExpectedFilePattern.exec(path.basename(expectedFile))?.groups?.fixtureName;
    return fixtureName === undefined ? undefined : path.relative(folder, path.join(path.dirname(expectedFile), fixtureName));
  };
}

function isDefined<T>(value: T | undefined): value is T {
  return value !== undefined;
}

function pinnedFixtures(folder: string): string[] {
  return filesIn(folder).map(toFixtureOfPinnedFile(folder)).filter(isDefined);
}

function pinnedExpectedFileOf(fixturePath: string): string {
  return path.join(path.dirname(fixturePath), `expected.${path.basename(fixturePath)}.json`);
}

function readRuleOptionOverrides(folder: string, ruleId: string): Linter.Config[] {
  const optionsFile = path.join(folder, 'options.json');
  if (!existsSync(optionsFile)) {
    return [];
  }
  const options: unknown = JSON.parse(readFileSync(optionsFile, 'utf8'));
  return [{ rules: { [ruleId]: ['error', options] } }];
}

async function lintMessages(filePath: string, ruleOptionOverrides: readonly Linter.Config[]): Promise<Linter.LintMessage[]> {
  const eslint = await createEslintForFixture(filePath, ruleOptionOverrides);
  const [result] = await eslint.lintFiles([filePath]);
  return result?.messages ?? [];
}

function toRuleIdOf(message: Readonly<Linter.LintMessage>): string | undefined {
  return message.ruleId ?? undefined;
}

function isFatalMessage(message: Readonly<Linter.LintMessage>): boolean {
  return message.ruleId === null;
}

async function reportedRuleIds(filePath: string, ruleOptionOverrides: readonly Linter.Config[]): Promise<string[]> {
  const messages = await lintMessages(filePath, ruleOptionOverrides);
  return messages.map(toRuleIdOf).filter(isDefined);
}

interface ExpectedReports {
  message: string;
  lines: number[];
}

function isNumber(value: unknown): boolean {
  return typeof value === 'number';
}

function toReportAtLine(message: string): (line: number) => { message: string; line: number } {
  return (line) => ({ message, line });
}

function isExpectedReports(value: unknown): value is ExpectedReports {
  return (
    typeof value === 'object' &&
    value !== null &&
    'message' in value &&
    'lines' in value &&
    typeof value.message === 'string' &&
    Array.isArray(value.lines) &&
    value.lines.every(isNumber)
  );
}

function readExpectedReports(filePath: string): ExpectedReports {
  const parsed: unknown = JSON.parse(readFileSync(filePath, 'utf8'));
  if (!isExpectedReports(parsed)) {
    throw new Error(`${filePath} must hold { "message": string, "lines": number[] }.`);
  }
  return parsed;
}

function whereMessageOfRule(ruleId: string): (message: Readonly<Linter.LintMessage>) => boolean {
  return (message) => message.ruleId === ruleId;
}

function toReportOf({ message, line }: Readonly<Linter.LintMessage>): { message: string; line: number } {
  return { message, line };
}

async function reportsOfRule(
  filePath: string,
  ruleId: string,
  ruleOptionOverrides: readonly Linter.Config[],
): Promise<{ message: string; line: number }[]> {
  const messages = await lintMessages(filePath, ruleOptionOverrides);
  return messages.filter(whereMessageOfRule(ruleId)).map(toReportOf);
}

function byRuleId([left]: readonly [string, unknown], [right]: readonly [string, unknown]): number {
  return left.localeCompare(right);
}

async function resolvedRulesSortedById(options: CodeViolationOptions, filePath: string): Promise<string> {
  const eslint = await createExportedConfigEslint(options);
  const config = await eslint.calculateConfigForFile(filePath);
  const rules = Object.entries(config?.rules ?? {}).toSorted(byRuleId);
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

function whereIncludedIn(names: readonly string[]): (name: string) => boolean {
  return (name) => names.includes(name);
}

function whereExcludedFrom(names: readonly string[]): (name: string) => boolean {
  return (name) => !names.includes(name);
}

function whereOptionalPeer(peerDependenciesMeta: unknown): (name: string) => boolean {
  return (name) => fieldOf(fieldOf(peerDependenciesMeta, name), 'optional') === true;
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
    optionalPeerDependencies: dependencyNames(peerDependenciesMeta).filter(whereOptionalPeer(peerDependenciesMeta)),
  };
}

function toRuleOff(ruleId: string): [string, 'off'] {
  return [ruleId, 'off'];
}

function configWithOnlyRuleWithoutTypeInformation(ruleId: string): Linter.Config[] {
  const snapshotRuleIds = Object.keys(JSON.parse(readFileSync(snapshotPath, 'utf8')) as Record<string, unknown>);
  return [
    { languageOptions: { parserOptions: { projectService: false } } },
    { rules: { ...Object.fromEntries(snapshotRuleIds.map(toRuleOff)), [ruleId]: 'error' } },
  ];
}

const rulesThatNeedTypeInformation = ['code-violation/array-callback-name', 'code-violation/no-inline-array-callback'];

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
      const { codeViolation: codeViolationWithMissingPlugin } = await import('../src/index.ts');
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

  it.each(rulesThatNeedTypeInformation)('throws a clear error when %s gets no type information', async (ruleId) => {
    const eslint = await createExportedConfigEslint({}, configWithOnlyRuleWithoutTypeInformation(ruleId));
    await expect(
      eslint.lintText('export const names = ["a"].map(String);', { filePath: path.join(repositoryRoot, 'src', 'untyped.ts') }),
    ).rejects.toThrow('need type information');
  });

  describe.each(readdirSync(fixturesDirectory))('%s', (folderName) => {
    const ruleId = ruleIdFromFolderName(folderName);
    const folder = path.join(fixturesDirectory, folderName);
    const ruleOptionOverrides = readRuleOptionOverrides(folder, ruleId);
    const mustReport = path.join(folder, 'must-report.ts');
    const mustReportFiles = fixtureFilesStartingWith(folder, 'must-report');
    const mustNotReportFiles = fixtureFilesStartingWith(folder, 'must-not-report');

    it.each(mustReportFiles)(`reports ${ruleId} on %s`, async (filePath) => {
      expect(await reportedRuleIds(filePath, ruleOptionOverrides)).toContain(ruleId);
    });

    const expectedFile = path.join(fixturesDirectory, folderName, 'expected.json');

    const isCustomRule = folderName.startsWith('code-violation--');

    it.runIf(existsSync(mustReport) && (isCustomRule || existsSync(expectedFile)))(
      `reports ${ruleId} on the lines and with the message of expected.json`,
      async () => {
        expect(existsSync(expectedFile), `${folderName} needs an expected.json file.`).toBe(true);
        const expected = readExpectedReports(expectedFile);
        expect(await reportsOfRule(mustReport, ruleId, ruleOptionOverrides)).toEqual(
          expected.lines.map(toReportAtLine(expected.message)),
        );
      },
    );

    it.each(pinnedFixtures(folder))(`reports ${ruleId} on %s on the lines and with the message of its expected file`, async (fixture) => {
      const fixturePath = path.join(folder, fixture);
      const expected = readExpectedReports(pinnedExpectedFileOf(fixturePath));
      expect(await reportsOfRule(fixturePath, ruleId, ruleOptionOverrides)).toEqual(
        expected.lines.map(toReportAtLine(expected.message)),
      );
    });

    it.each(mustNotReportFiles)(`does not report ${ruleId} on %s`, async (filePath) => {
      const messages = await lintMessages(filePath, ruleOptionOverrides);
      expect(messages.filter(isFatalMessage)).toEqual([]);
      expect(messages.map(toRuleIdOf)).not.toContain(ruleId);
    });
  });
});

function toDuplicateDependencyMessage(name: string): string {
  return `${name} is a peer dependency. Remove it from dependencies: the consumer installs it.`;
}

function toRequiredPeerDevelopmentDependencyMessage(name: string): string {
  return `${name} is a required peer dependency. Remove it from devDependencies: npm installs required peers by itself.`;
}

function toMissingOptionalPeerMessage(name: string): string {
  return `${name} is an optional peer dependency. Add it to devDependencies: npm does not install optional peers, and the tests need it.`;
}

describe('package.json', () => {
  const manifest = readPackageManifest();
  const isOptionalPeer = (name: string): boolean => manifest.optionalPeerDependencies.includes(name);

  it('lists no peer dependency in dependencies', () => {
    const duplicates = manifest.peerDependencies.filter(whereIncludedIn(manifest.dependencies));
    expect(duplicates.map(toDuplicateDependencyMessage)).toEqual([]);
  });

  it('lists no required peer dependency in devDependencies', () => {
    const isRequiredPeerInDevelopmentDependencies = (name: string): boolean => !isOptionalPeer(name) && manifest.devDependencies.includes(name);
    const duplicates = manifest.peerDependencies.filter(isRequiredPeerInDevelopmentDependencies);
    expect(duplicates.map(toRequiredPeerDevelopmentDependencyMessage)).toEqual([]);
  });

  it('lists each optional peer dependency in devDependencies', () => {
    const missing = manifest.optionalPeerDependencies.filter(whereExcludedFrom(manifest.devDependencies));
    expect(missing.map(toMissingOptionalPeerMessage)).toEqual([]);
  });
});
