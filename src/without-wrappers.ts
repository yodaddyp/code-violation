import type { Node } from 'estree';

function wrappedExpressionOf(node: Readonly<Node>, wrapperTypes: ReadonlySet<string>): Node | undefined {
  const isWrapper = wrapperTypes.has(node.type) && 'expression' in node && typeof node.expression === 'object';
  return isWrapper ? node.expression : undefined;
}

export function withoutWrappers(node: Readonly<Node>, wrapperTypes: ReadonlySet<string>): Node {
  const wrappedExpression = wrappedExpressionOf(node, wrapperTypes);
  return wrappedExpression ? withoutWrappers(wrappedExpression, wrapperTypes) : node;
}
