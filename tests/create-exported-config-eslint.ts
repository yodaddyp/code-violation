import type { Linter } from 'eslint';
import { ESLint } from 'eslint';
import { codeViolation, type CodeViolationOptions } from '../src/index.ts';
import { repositoryRoot } from './repository-root.ts';

export async function createExportedConfigEslint(
  options: CodeViolationOptions = {},
  ruleOptionOverrides: readonly Linter.Config[] = [],
): Promise<ESLint> {
  return new ESLint({
    cwd: repositoryRoot,
    overrideConfigFile: true,
    overrideConfig: [...(await codeViolation(options)), ...ruleOptionOverrides],
  });
}
