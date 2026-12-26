import type { Linter } from 'eslint';
import { base } from './configs/base.ts';

const typeAwareLinting: Linter.Config = {
  languageOptions: {
    parserOptions: { projectService: true },
  },
};

export default function codeViolation(): Linter.Config[] {
  return [...base, typeAwareLinting];
}
