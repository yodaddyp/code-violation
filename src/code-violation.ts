import type { Linter } from 'eslint';
import { base } from './configs/base.ts';
import { branching } from './configs/branching.ts';
import { conciseSyntax } from './configs/concise-syntax.ts';
import { functionsAndClasses } from './configs/functions-and-classes.ts';
import { immutability } from './configs/immutability.ts';
import { importStyle } from './configs/import-style.ts';
import { literals } from './configs/literals.ts';
import { loops } from './configs/loops.ts';
import { moduleBoundaries } from './configs/module-boundaries.ts';
import { operators } from './configs/operators.ts';
import { unsafeApis } from './configs/unsafe-apis.ts';
import { variables } from './configs/variables.ts';

export interface CodeViolationOptions {
  readonly react?: boolean;
}

const typeAwareLinting: Linter.Config = {
  languageOptions: {
    parserOptions: { projectService: true },
  },
};

const reactPluginPackages = [
  '@eslint-react/eslint-plugin',
  'eslint-plugin-react-hooks',
  'eslint-plugin-jsx-a11y-x',
  'eslint-plugin-testing-library',
];

async function requireReactPlugin(packageName: string): Promise<void> {
  try {
    await import(packageName);
  } catch (error) {
    throw new Error(`Install ${packageName} to use codeViolation({ react: true }).`, { cause: error });
  }
}

async function loadReactConfigs(): Promise<Linter.Config[]> {
  await Promise.all(reactPluginPackages.map((packageName) => requireReactPlugin(packageName)));
  const [{ react }, { reactMarkup }, { testingLibrary }] = await Promise.all([
    import('./configs/react.ts'),
    import('./configs/react-markup.ts'),
    import('./configs/testing-library.ts'),
  ]);
  return [...react, ...reactMarkup, ...testingLibrary];
}

export async function codeViolation(options: CodeViolationOptions = {}): Promise<Linter.Config[]> {
  const reactConfigs = options.react === true ? await loadReactConfigs() : [];
  return [...base, unsafeApis, functionsAndClasses, operators, moduleBoundaries, branching, loops, literals, variables, immutability, importStyle, conciseSyntax, typeAwareLinting, ...reactConfigs];
}
