import type { Linter } from 'eslint';
import { base } from './configs/base.ts';
import branching from './configs/branching.ts';
import conciseSyntax from './configs/concise-syntax.ts';
import functionsAndClasses from './configs/functions-and-classes.ts';
import importStyle from './configs/import-style.ts';
import literals from './configs/literals.ts';
import loops from './configs/loops.ts';
import moduleBoundaries from './configs/module-boundaries.ts';
import operators from './configs/operators.ts';
import unsafeApis from './configs/unsafe-apis.ts';
import variables from './configs/variables.ts';

const typeAwareLinting: Linter.Config = {
  languageOptions: {
    parserOptions: { projectService: true },
  },
};

export default function codeViolation(): Linter.Config[] {
  return [...base, unsafeApis, functionsAndClasses, operators, moduleBoundaries, branching, loops, literals, variables, importStyle, conciseSyntax, typeAwareLinting];
}
