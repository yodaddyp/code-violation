import type { Node } from 'estree';

interface WrapperNode {
  readonly expression: Node;
}

export function withoutWrappers(node: Readonly<Node>, wrapperTypes: ReadonlySet<string>): Node {
  return wrapperTypes.has(node.type) ? withoutWrappers((node as unknown as WrapperNode).expression, wrapperTypes) : node;
}
