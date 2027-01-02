import type { Rule, Scope, SourceCode } from 'eslint';
import type { Identifier, Node } from 'estree';
import type { Type, TypeChecker } from 'typescript';
import { typeScriptParserServicesOf } from '../../typescript-parser-services-of.ts';

const useOptionalChainMessage =
  'Do not pass undefined through by hand. Use optional chaining, for example `x?.name` or `x?.f()`. The type of `x` does not include null, so the result stays the same.';

const useLogicalAndMessage =
  'Do not pass undefined through by hand. Use `x && f(x)`. Apart from undefined, the type of `x` holds only objects, functions or symbols, which are never falsy, so the result stays the same.';

interface PassThrough {
  readonly operand: Node;
  readonly value: Node;
}

interface OperandTypeCheck {
  readonly canBeNull: (operand: Node) => boolean;
  readonly canBeFalsyApartFromUndefined: (operand: Node) => boolean;
}

function isNode(value: unknown): value is Node {
  return typeof value === 'object' && value !== null && 'type' in value && typeof value.type === 'string';
}

function isUndefinedIdentifier(node: unknown): boolean {
  return isNode(node) && node.type === 'Identifier' && node.name === 'undefined';
}

function comparedWithUndefined(test: Node, operator: '===' | '!=='): Node | undefined {
  if (test.type !== 'BinaryExpression' || test.operator !== operator) {
    return undefined;
  }
  if (isUndefinedIdentifier(test.right)) {
    return test.left;
  }
  return isUndefinedIdentifier(test.left) ? test.right : undefined;
}

function isPath(node: Node): boolean {
  const isVariable = node.type === 'Identifier' && !isUndefinedIdentifier(node);
  const isStaticMember =
    node.type === 'MemberExpression' && !node.computed && node.property.type === 'Identifier' && isPath(node.object);
  return isVariable || isStaticMember;
}

function whereReferenceIs(identifier: Identifier): (reference: Scope.Reference) => boolean {
  return (reference) => reference.identifier === identifier;
}

function referenceOf(sourceCode: SourceCode, identifier: Identifier): Scope.Reference | undefined {
  return sourceCode.getScope(identifier).references.find(whereReferenceIs(identifier));
}

function isSameVariable(sourceCode: SourceCode, candidate: Identifier, operand: Identifier): boolean {
  const candidateReference = referenceOf(sourceCode, candidate);
  const operandReference = referenceOf(sourceCode, operand);
  if (candidateReference === undefined || operandReference === undefined) {
    return false;
  }
  const isUndeclaredGlobal = operandReference.resolved === null;
  return isUndeclaredGlobal
    ? candidateReference.resolved === null && candidate.name === operand.name
    : candidateReference.resolved === operandReference.resolved;
}

function isSamePath(sourceCode: SourceCode, candidate: Node, operand: Node): boolean {
  const isSameIdentifier =
    candidate.type === 'Identifier' && operand.type === 'Identifier' && isSameVariable(sourceCode, candidate, operand);
  return (
    isSameIdentifier ||
    (candidate.type === 'MemberExpression' &&
      operand.type === 'MemberExpression' &&
      !candidate.computed &&
      candidate.property.type === 'Identifier' &&
      operand.property.type === 'Identifier' &&
      candidate.property.name === operand.property.name &&
      isSamePath(sourceCode, candidate.object, operand.object))
  );
}

function isStaticName(node: Node, key: string): boolean {
  const isMemberProperty = node.type === 'MemberExpression' && key === 'property';
  const isObjectKey =
    (node.type === 'Property' || node.type === 'PropertyDefinition' || node.type === 'MethodDefinition') && key === 'key';
  return (isMemberProperty || isObjectKey) && 'computed' in node && !node.computed;
}

function whereKeyIsRead(node: Node): (key: string) => boolean {
  return (key) => !isStaticName(node, key);
}

function nodesAtKeyOf(node: Node): (key: string) => Node[] {
  return (key) => {
    const value: unknown = Reflect.get(node, key);
    if (Array.isArray(value)) {
      return value.filter(isNode);
    }
    return isNode(value) ? [value] : [];
  };
}

function readChildrenOf(sourceCode: SourceCode, node: Node): Node[] {
  const keys = sourceCode.visitorKeys[node.type] ?? [];
  return keys.filter(whereKeyIsRead(node)).flatMap(nodesAtKeyOf(node));
}

function readsOperand(sourceCode: SourceCode, operand: Node): (node: Node) => boolean {
  return function isReading(node) {
    return isSamePath(sourceCode, node, operand) || readChildrenOf(sourceCode, node).some(isReading);
  };
}

function chainStepOf(node: Node): Node | undefined {
  if (node.type === 'MemberExpression') {
    return node.object;
  }
  if (node.type === 'CallExpression') {
    return node.callee;
  }
  return node.type === 'ChainExpression' ? node.expression : undefined;
}

function isChainOnOperand(sourceCode: SourceCode, value: Node, operand: Node): boolean {
  const step = chainStepOf(value);
  return step !== undefined && (isSamePath(sourceCode, step, operand) || isChainOnOperand(sourceCode, step, operand));
}

function ternaryPassThroughOf(node: Node): PassThrough | undefined {
  if (node.type !== 'ConditionalExpression') {
    return undefined;
  }
  const checkedWhenUndefined = comparedWithUndefined(node.test, '===');
  if (checkedWhenUndefined !== undefined && isUndefinedIdentifier(node.consequent)) {
    return { operand: checkedWhenUndefined, value: node.alternate };
  }
  const checkedWhenDefined = comparedWithUndefined(node.test, '!==');
  const isDefinedBranchFirst = checkedWhenDefined !== undefined && isUndefinedIdentifier(node.alternate);
  return isDefinedBranchFirst ? { operand: checkedWhenDefined, value: node.consequent } : undefined;
}

function soleStatementOf(statements: readonly Node[]): Node | undefined {
  return statements.length === 1 ? statements[0] : undefined;
}

function isReturningUndefined(statement: Node): boolean {
  if (statement.type === 'BlockStatement') {
    const sole = soleStatementOf(statement.body);
    return sole !== undefined && isReturningUndefined(sole);
  }
  const isBareReturn = statement.type === 'ReturnStatement' && !statement.argument;
  return isBareReturn || (statement.type === 'ReturnStatement' && isUndefinedIdentifier(statement.argument));
}

function statementsAround(node: Rule.Node): readonly Node[] {
  const { parent } = node;
  return parent?.type === 'BlockStatement' || parent?.type === 'Program' ? parent.body : [];
}

function statementAfter(node: Rule.Node): Node | undefined {
  const statements = statementsAround(node);
  return statements[statements.indexOf(node) + 1];
}

function ifReturnPassThroughOf(node: Rule.Node): PassThrough | undefined {
  if (node.type !== 'IfStatement' || node.alternate || !isReturningUndefined(node.consequent)) {
    return undefined;
  }
  const operand = comparedWithUndefined(node.test, '===');
  const following = statementAfter(node);
  const returnedValue = following?.type === 'ReturnStatement' ? following.argument : undefined;
  return operand !== undefined && returnedValue ? { operand, value: returnedValue } : undefined;
}

function falsyTypesApartFromUndefined(checker: TypeChecker): readonly Type[] {
  return [
    checker.getNullType(),
    checker.getFalseType(),
    checker.getNumberLiteralType(0),
    checker.getBigIntLiteralType({ negative: false, base10Value: '0' }),
    checker.getStringLiteralType(''),
  ];
}

function operandTypeCheckOf(context: Readonly<Rule.RuleContext>): OperandTypeCheck {
  const services = typeScriptParserServicesOf(context);
  const checker = services.program.getTypeChecker();
  const falsyTypes = falsyTypesApartFromUndefined(checker);
  const constrainedTypeOf = (operand: Node): Type => {
    const type = checker.getTypeAtLocation(services.esTreeNodeToTSNodeMap.get(operand));
    return checker.getBaseConstraintOfType(type) ?? type;
  };
  const whereTypeHolds = (type: Type): ((falsyType: Type) => boolean) => (falsyType) => checker.isTypeAssignableTo(falsyType, type);
  return {
    canBeNull: (operand) => whereTypeHolds(constrainedTypeOf(operand))(checker.getNullType()),
    canBeFalsyApartFromUndefined: (operand) => falsyTypes.some(whereTypeHolds(constrainedTypeOf(operand))),
  };
}

function messageIdFor(
  sourceCode: SourceCode,
  types: OperandTypeCheck,
  { operand, value }: PassThrough,
): 'useOptionalChain' | 'useLogicalAnd' | undefined {
  if (!isPath(operand) || !readsOperand(sourceCode, operand)(value)) {
    return undefined;
  }
  if (isChainOnOperand(sourceCode, value, operand) && !types.canBeNull(operand)) {
    return 'useOptionalChain';
  }
  return types.canBeFalsyApartFromUndefined(operand) ? undefined : 'useLogicalAnd';
}

export const noUndefinedPassThrough: Rule.RuleModule = {
  meta: {
    type: 'problem',
    schema: [],
    messages: { useOptionalChain: useOptionalChainMessage, useLogicalAnd: useLogicalAndMessage },
  },
  create(context) {
    const { sourceCode } = context;
    const types = operandTypeCheckOf(context);
    const reportPassThrough = (node: Rule.Node, passThrough: PassThrough | undefined): void => {
      const messageId = passThrough && messageIdFor(sourceCode, types, passThrough);
      if (messageId !== undefined) {
        context.report({ node, messageId });
      }
    };
    return {
      ConditionalExpression(node: Rule.Node) {
        reportPassThrough(node, ternaryPassThroughOf(node));
      },
      IfStatement(node: Rule.Node) {
        reportPassThrough(node, ifReturnPassThroughOf(node));
      },
    };
  },
};
