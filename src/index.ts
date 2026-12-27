import type { Linter } from 'eslint';
import applyAgentMessages from './agent-messages/apply-agent-messages.ts';
import { base } from './configs/base.ts';

const typeAwareLinting: Linter.Config = {
  languageOptions: {
    parserOptions: { projectService: true },
  },
};

export default function codeViolation(): Linter.Config[] {
  return applyAgentMessages([...base, typeAwareLinting]);
}
