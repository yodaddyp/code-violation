import type { Rule } from 'eslint';
import type { Node } from 'estree';
import type { Node as TypeScriptNode, Program } from 'typescript';

export interface TypeScriptParserServices {
  readonly program: Program;
  readonly esTreeNodeToTSNodeMap: { get(node: Readonly<Node>): TypeScriptNode };
}

function missingTypeInformationMessage(ruleId: string, filename: string): string {
  return [
    `${ruleId} needs type information, but the parser gave no TypeScript program for this file.`,
    'Set languageOptions.parserOptions.projectService to true, as codeViolation() does,',
    'and include the file in a tsconfig. See https://tseslint.com/typed-linting.',
    `\nFile: ${filename}`,
  ].join(' ');
}

function hasTypeInformation(services: unknown): services is TypeScriptParserServices {
  return (
    typeof services === 'object' &&
    services !== null &&
    'program' in services &&
    services.program !== null &&
    services.program !== undefined &&
    'esTreeNodeToTSNodeMap' in services
  );
}

export function typeScriptParserServicesOf(context: Readonly<Rule.RuleContext>): TypeScriptParserServices {
  const services: unknown = context.sourceCode.parserServices;
  if (!hasTypeInformation(services)) {
    throw new Error(missingTypeInformationMessage(context.id, context.filename));
  }
  return services;
}
