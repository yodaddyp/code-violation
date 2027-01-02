import type { Rule } from 'eslint';
import type { Node } from 'estree';
import type { Node as TypeScriptNode, Program, Type, TypeChecker } from 'typescript';

export type ArrayReceiverCheck = (receiver: Readonly<Node>) => boolean;

interface TypeScriptParserServices {
  readonly program: Program;
  readonly esTreeNodeToTSNodeMap: { get(node: Readonly<Node>): TypeScriptNode };
}

const missingTypeInformationMessage = [
  'code-violation/array-callback-name and code-violation/no-inline-array-callback need type information,',
  'but the parser gave no TypeScript program for this file.',
  'Set languageOptions.parserOptions.projectService to true, as codeViolation() does,',
  'and include the file in a tsconfig. See https://tseslint.com/typed-linting.',
].join(' ');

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

function typeScriptParserServicesOf(context: Readonly<Rule.RuleContext>): TypeScriptParserServices {
  const services: unknown = context.sourceCode.parserServices;
  if (!hasTypeInformation(services)) {
    throw new Error(`${missingTypeInformationMessage}\nFile: ${context.filename}`);
  }
  return services;
}

function whereArrayOrTupleType(checker: TypeChecker): (type: Readonly<Type>) => boolean {
  return function isArrayOrTupleType(type) {
    const constrainedType = checker.getNonNullableType(checker.getBaseConstraintOfType(type) ?? type);
    return constrainedType.isUnion()
      ? constrainedType.types.every(isArrayOrTupleType)
      : checker.isArrayType(constrainedType) || checker.isTupleType(constrainedType);
  };
}

export function arrayReceiverCheckOf(context: Readonly<Rule.RuleContext>): ArrayReceiverCheck {
  const services = typeScriptParserServicesOf(context);
  const checker = services.program.getTypeChecker();
  const isArrayOrTupleType = whereArrayOrTupleType(checker);
  return (receiver) => isArrayOrTupleType(checker.getTypeAtLocation(services.esTreeNodeToTSNodeMap.get(receiver)));
}
