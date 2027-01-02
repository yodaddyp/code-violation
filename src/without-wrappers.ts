import { isSyntaxNode, type SyntaxNode } from './is-syntax-node.ts';

function isWrapperInFamily(
  node: SyntaxNode,
  wrapperTypes: ReadonlySet<string>,
): node is SyntaxNode & { readonly expression: SyntaxNode } {
  return wrapperTypes.has(node.type) && 'expression' in node && isSyntaxNode(node.expression);
}

export function withoutWrappers(node: SyntaxNode, wrapperTypes: ReadonlySet<string>): SyntaxNode {
  return isWrapperInFamily(node, wrapperTypes) ? withoutWrappers(node.expression, wrapperTypes) : node;
}
