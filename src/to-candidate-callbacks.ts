import type { LogicalExpression, Node } from 'estree';
import { transparentWrapperTypes } from './transparent-wrapper-types.ts';
import { withoutWrappers } from './without-wrappers.ts';

function isFallbackOperator(operator: LogicalExpression['operator']): boolean {
  return operator === '??' || operator === '||';
}

export function toCandidateCallbacks(callback: Readonly<Node>): Node[] {
  const unwrapped = withoutWrappers(callback, transparentWrapperTypes);
  if (unwrapped.type === 'ConditionalExpression') {
    return [unwrapped.consequent, unwrapped.alternate].flatMap(toCandidateCallbacks);
  }
  if (unwrapped.type === 'LogicalExpression' && isFallbackOperator(unwrapped.operator)) {
    return [unwrapped.left, unwrapped.right].flatMap(toCandidateCallbacks);
  }
  return [unwrapped];
}
