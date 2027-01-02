import type { Node } from 'estree';
import type { SyntaxNode } from './is-syntax-node.ts';

export function isNodeOfType<K extends Node['type']>(node: SyntaxNode, type: K): node is Extract<Node, { readonly type: K }> {
  return node.type === type;
}
