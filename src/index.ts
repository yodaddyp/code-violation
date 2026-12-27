import type { Linter } from 'eslint';
import { base } from './configs/base.ts';

export default function codeViolation(): Linter.Config[] {
  return [...base];
}
