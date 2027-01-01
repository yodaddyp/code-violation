import { isSyntaxNode, type SyntaxNode } from './is-syntax-node.ts';

function isWrapperInFamily<T extends SyntaxNode>(
  node: T,
  wrapperTypes: ReadonlySet<string>,
): node is T & { readonly expression: SyntaxNode } {
  return wrapperTypes.has(node.type) && 'expression' in node && isSyntaxNode(node.expression);
}

export function withoutWrappers<T extends SyntaxNode>(node: T, wrapperTypes: ReadonlySet<string>): T | SyntaxNode {
  return isWrapperInFamily(node, wrapperTypes) ? withoutWrappers(node.expression, wrapperTypes) : node;
}
