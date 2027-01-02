import type { Rule } from 'eslint';
import type { Node } from 'estree';

const noUndefinedPassThroughMessage =
  'Do not pass undefined through by hand. Use optional chaining, for example `x?.f()`, when the value reads a property or calls a method of `x`. Otherwise use `x && f(x)` only when `x` can never be `0`, `""`, `false` or `null`.';

function isNode(value: unknown): value is Node {
  return typeof value === 'object' && value !== null && 'type' in value && typeof value.type === 'string';
}

function isUndefinedIdentifier(node: unknown): boolean {
  return isNode(node) && node.type === 'Identifier' && node.name === 'undefined';
}

function comparedWithUndefined(test: Node, operator: '===' | '!=='): Node | undefined {
  if (test.type !== 'BinaryExpression' || test.operator !== operator) {
    return undefined;
  }
  if (isUndefinedIdentifier(test.right)) {
    return test.left;
  }
  return isUndefinedIdentifier(test.left) ? test.right : undefined;
}

function dottedNameOf(node: unknown): string | undefined {
  if (isNode(node) && node.type === 'Identifier') {
    return node.name;
  }
  if (!isNode(node) || node.type !== 'MemberExpression' || node.computed || node.property.type !== 'Identifier') {
    return undefined;
  }
  const objectName = dottedNameOf(node.object);
  return objectName && `${objectName}.${node.property.name}`;
}

function nodesInEntry([key, value]: [string, unknown]): Node[] {
  if (key === 'parent') {
    return [];
  }
  if (Array.isArray(value)) {
    return value.filter(isNode);
  }
  return isNode(value) ? [value] : [];
}

function childNodesOf(node: Node): Node[] {
  const entries: [string, unknown][] = Object.entries(node);
  return entries.flatMap(nodesInEntry);
}

function referenceMatcher(dottedName: string): (node: Node) => boolean {
  return (node) => dottedNameOf(node) === dottedName || childNodesOf(node).some(referenceMatcher(dottedName));
}

function isReadingOperand(expression: Node, operand: Node | undefined): boolean {
  const dottedName = dottedNameOf(operand);
  return dottedName !== undefined && referenceMatcher(dottedName)(expression);
}

function isTernaryPassThrough(node: Node): boolean {
  if (node.type !== 'ConditionalExpression') {
    return false;
  }
  const checkedWhenUndefined = comparedWithUndefined(node.test, '===');
  const checkedWhenDefined = comparedWithUndefined(node.test, '!==');
  return (
    (isUndefinedIdentifier(node.consequent) && isReadingOperand(node.alternate, checkedWhenUndefined)) ||
    (isUndefinedIdentifier(node.alternate) && isReadingOperand(node.consequent, checkedWhenDefined))
  );
}

function soleStatementOf(statements: readonly Node[]): Node | undefined {
  return statements.length === 1 ? statements[0] : undefined;
}

function isReturningUndefined(statement: Node): boolean {
  if (statement.type === 'BlockStatement') {
    const sole = soleStatementOf(statement.body);
    return sole !== undefined && isReturningUndefined(sole);
  }
  return statement.type === 'ReturnStatement' && isUndefinedIdentifier(statement.argument);
}

function statementsAround(node: Rule.Node): readonly Node[] {
  const { parent } = node;
  return parent?.type === 'BlockStatement' || parent?.type === 'Program' ? parent.body : [];
}

function statementAfter(node: Rule.Node): Node | undefined {
  const statements = statementsAround(node);
  return statements[statements.indexOf(node) + 1];
}

function isIfReturnPassThrough(node: Rule.Node): boolean {
  if (node.type !== 'IfStatement' || node.alternate) {
    return false;
  }
  const checkedWhenUndefined = comparedWithUndefined(node.test, '===');
  const following = statementAfter(node);
  return (
    isReturningUndefined(node.consequent) &&
    following?.type === 'ReturnStatement' &&
    isReadingOperand(following, checkedWhenUndefined)
  );
}

export const noUndefinedPassThrough: Rule.RuleModule = {
  meta: {
    type: 'problem',
    schema: [],
    messages: { noUndefinedPassThrough: noUndefinedPassThroughMessage },
  },
  create(context) {
    return {
      ConditionalExpression(node: Rule.Node) {
        if (isTernaryPassThrough(node)) {
          context.report({ node, messageId: 'noUndefinedPassThrough' });
        }
      },
      IfStatement(node: Rule.Node) {
        if (isIfReturnPassThrough(node)) {
          context.report({ node, messageId: 'noUndefinedPassThrough' });
        }
      },
    };
  },
};
