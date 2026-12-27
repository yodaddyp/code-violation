import { ESLint } from 'eslint';
import { fileURLToPath, URL } from 'node:url';
import codeViolation, { type CodeViolationOptions } from '../src/index.ts';

export const repositoryRoot = fileURLToPath(new URL('..', import.meta.url));

export async function createExportedConfigEslint(options: CodeViolationOptions = {}): Promise<ESLint> {
  return new ESLint({
    cwd: repositoryRoot,
    overrideConfigFile: true,
    overrideConfig: await codeViolation(options),
  });
}
