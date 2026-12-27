import { ESLint } from 'eslint';
import { fileURLToPath, URL } from 'node:url';
import codeViolation from '../src/index.ts';

export const repositoryRoot = fileURLToPath(new URL('..', import.meta.url));

export function createExportedConfigEslint(): ESLint {
  return new ESLint({
    cwd: repositoryRoot,
    overrideConfigFile: true,
    overrideConfig: codeViolation(),
  });
}
