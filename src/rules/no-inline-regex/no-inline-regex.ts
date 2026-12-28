import type { Rule } from 'eslint';

const noInlineRegexMessage =
  'Move this regular expression into a const with a name that says what it matches, for example const isoDatePattern = /^\\d{4}-\\d{2}-\\d{2}$/.';

const wholeConstInitialValueSelector =
  'VariableDeclaration[kind="const"] > VariableDeclarator[id.type="Identifier"] > Literal.init';

export const noInlineRegex: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: { noInlineRegex: noInlineRegexMessage },
  },
  create(context) {
    const namedPatterns = new Set<Rule.Node>();
    const patterns: Rule.Node[] = [];

    return {
      [wholeConstInitialValueSelector](node: Rule.Node) {
        namedPatterns.add(node);
      },
      'Literal[regex]': (node: Rule.Node) => {
        patterns.push(node);
      },
      'Program:exit': () => {
        patterns
          .filter((pattern) => !namedPatterns.has(pattern))
          .forEach((pattern) => {
            context.report({ node: pattern, messageId: 'noInlineRegex' });
          });
      },
    };
  },
};
