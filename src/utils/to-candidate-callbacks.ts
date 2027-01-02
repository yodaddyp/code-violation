import type { ArrowFunctionExpression, CallExpression, Expression, FunctionExpression, Identifier, LogicalExpression, MemberExpression, Node } from 'estree';
import { isNodeOfType } from './is-node-of-type.ts';
import type { SyntaxNode } from './is-syntax-node.ts';
import { transparentWrapperTypes } from './transparent-wrapper-types.ts';
import { withoutWrappers } from './without-wrappers.ts';

export type CandidateCallback = ArrowFunctionExpression | CallExpression | FunctionExpression | Identifier | MemberExpression;

const candidateCallbackTypes: ReadonlySet<string> = new Set<CandidateCallback['type']>([
  'ArrowFunctionExpression',
  'CallExpression',
  'FunctionExpression',
  'Identifier',
  'MemberExpression',
]);

function isCandidateCallback(node: SyntaxNode): node is CandidateCallback {
  return candidateCallbackTypes.has(node.type);
}

function isFallbackOperator(operator: LogicalExpression['operator']): boolean {
  return operator === '??' || operator === '||';
}

function toOperandsThatCanBeFunctions(expression: Readonly<LogicalExpression>): Expression[] {
  return isFallbackOperator(expression.operator) ? [expression.left, expression.right] : [expression.right];
}

export function toCandidateCallbacks(callback: Readonly<Node>): CandidateCallback[] {
  const unwrapped = withoutWrappers(callback, transparentWrapperTypes);
  if (isNodeOfType(unwrapped, 'ConditionalExpression')) {
    return [unwrapped.consequent, unwrapped.alternate].flatMap(toCandidateCallbacks);
  }
  if (isNodeOfType(unwrapped, 'LogicalExpression')) {
    return toOperandsThatCanBeFunctions(unwrapped).flatMap(toCandidateCallbacks);
  }
  return isCandidateCallback(unwrapped) ? [unwrapped] : [];
}
