import codeViolation from '../src/index.ts';
import { ESLint } from 'eslint';
import { fileURLToPath, URL } from 'node:url';

export const repoRoot = fileURLToPath(new URL('..', import.meta.url));

export function createExportedConfigEslint(): ESLint {
  return new ESLint({
    cwd: repoRoot,
    overrideConfigFile: true,
    overrideConfig: codeViolation(),
  });
}
