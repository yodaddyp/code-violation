import type { Rule } from 'eslint';

const noTypeAssertionMessage =
  'Do not use a type cast. Write a type guard, annotate the const, use satisfies, or parse the value.';

const notConstAssertion = ":not([typeAnnotation.typeName.name='const'])";

const typeAssertionSelector = `TSAsExpression${notConstAssertion}, TSTypeAssertion${notConstAssertion}`;

export const noTypeAssertion: Rule.RuleModule = {
  meta: {
    type: 'problem',
    schema: [],
    messages: { noTypeAssertion: noTypeAssertionMessage },
  },
  create(context) {
    return {
      [typeAssertionSelector](node: Rule.Node) {
        context.report({ node, messageId: 'noTypeAssertion' });
      },
    };
  },
};
