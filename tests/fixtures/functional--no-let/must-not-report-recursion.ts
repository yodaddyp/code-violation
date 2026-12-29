interface TreeNode {
  readonly parent: TreeNode | undefined;
}

export function findRoot(node: TreeNode): TreeNode {
  if (node.parent !== undefined) {
    return findRoot(node.parent);
  }
  return node;
}
