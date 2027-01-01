import type { ExportDefaultDeclaration, Node } from 'estree';

type WrappableNode = Node | ExportDefaultDeclaration['declaration'];

function wrappedExpressionOf(node: Readonly<WrappableNode>, wrapperTypes: ReadonlySet<string>): Node | undefined {
  const isWrapper = wrapperTypes.has(node.type) && 'expression' in node && typeof node.expression === 'object';
  return isWrapper ? node.expression : undefined;
}

export function withoutWrappers<T extends Readonly<WrappableNode>>(node: T, wrapperTypes: ReadonlySet<string>): T | Node {
  const wrappedExpression = wrappedExpressionOf(node, wrapperTypes);
  return wrappedExpression ? withoutWrappers(wrappedExpression, wrapperTypes) : node;
}
