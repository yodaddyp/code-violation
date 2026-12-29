interface TreeNode {
  readonly parent: TreeNode | undefined;
}

export function mustNotReport(node: TreeNode): TreeNode {
  if (node.parent !== undefined) {
    return mustNotReport(node.parent);
  }
  return node;
}
