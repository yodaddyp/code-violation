interface SyntaxNode {
  readonly type: string;
}

function isSyntaxNode(value: unknown): value is SyntaxNode {
  return typeof value === 'object' && value !== null && 'type' in value && typeof value.type === 'string';
}

function isWrapperInFamily<T extends SyntaxNode>(node: T, wrapperTypes: ReadonlySet<string>): node is T & { readonly expression: T } {
  return wrapperTypes.has(node.type) && 'expression' in node && isSyntaxNode(node.expression);
}

export function withoutWrappers<T extends SyntaxNode>(node: T, wrapperTypes: ReadonlySet<string>): T {
  return isWrapperInFamily(node, wrapperTypes) ? withoutWrappers(node.expression, wrapperTypes) : node;
}
