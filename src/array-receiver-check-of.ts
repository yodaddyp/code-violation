import type { Rule } from 'eslint';
import type { Node } from 'estree';
import type { Node as TypeScriptNode, Program, Type, TypeChecker } from 'typescript';

export type ArrayReceiverCheck = (receiver: Readonly<Node>) => boolean;

interface TypeScriptParserServices {
  readonly program: Program;
  readonly esTreeNodeToTSNodeMap: { get(node: Readonly<Node>): TypeScriptNode };
}

function hasTypeInformation(services: unknown): services is TypeScriptParserServices {
  return typeof services === 'object' && services !== null && 'program' in services && services.program !== null && 'esTreeNodeToTSNodeMap' in services;
}

function whereArrayOrTupleType(checker: TypeChecker): (type: Readonly<Type>) => boolean {
  return function isArrayOrTupleType(type) {
    const constrainedType = checker.getNonNullableType(checker.getBaseConstraintOfType(type) ?? type);
    return constrainedType.isUnion()
      ? constrainedType.types.every(isArrayOrTupleType)
      : checker.isArrayType(constrainedType) || checker.isTupleType(constrainedType);
  };
}

function isNeverArrayReceiver(): boolean {
  return false;
}

export function arrayReceiverCheckOf(context: Readonly<Rule.RuleContext>): ArrayReceiverCheck {
  const services: unknown = context.sourceCode.parserServices;
  if (!hasTypeInformation(services)) {
    return isNeverArrayReceiver;
  }
  const checker = services.program.getTypeChecker();
  const isArrayOrTupleType = whereArrayOrTupleType(checker);
  return (receiver) => isArrayOrTupleType(checker.getTypeAtLocation(services.esTreeNodeToTSNodeMap.get(receiver)));
}
