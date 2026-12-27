import type { Rule } from 'eslint';
import type { Comment } from 'estree';

export const noCommentsMessage =
  'Do not write comments. Put the meaning in a name: extract a named function or a named value. Put the reason for a change in the commit message, and prove behaviour with a test. When a directive comment hides an error, fix the error instead.';

const tripleSlashReferencePattern = /^\/\s*<reference\s+(types|path|lib)="[^"]*"\s*\/>\s*$/;
const deprecatedOnlyJsDocPattern = /^\*[ \t]*@deprecated[ \t]+[^@\s][^@\n]*$/;

const declarationSelector = [
  'FunctionDeclaration',
  'ClassDeclaration',
  'VariableDeclaration',
  'TSDeclareFunction',
  'TSInterfaceDeclaration',
  'TSTypeAliasDeclaration',
  'TSEnumDeclaration',
  'TSEnumMember',
  'TSModuleDeclaration',
  'ExportNamedDeclaration',
  'ExportDefaultDeclaration',
  'MethodDefinition',
  'PropertyDefinition',
  'TSAbstractMethodDefinition',
  'TSAbstractPropertyDefinition',
  'TSPropertySignature',
  'TSMethodSignature',
].join(', ');

function isDeprecatedOnlyJsDoc(comment: Comment): boolean {
  return comment.type === 'Block' && deprecatedOnlyJsDocPattern.test(comment.value.trimEnd());
}

export const noComments: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: { noComments: noCommentsMessage },
  },
  create(context) {
    const { sourceCode } = context;
    const firstTokenStart = sourceCode.ast.tokens[0]?.range[0] ?? Number.POSITIVE_INFINITY;
    const commentsAboveDeclarations = new Set<Comment>();

    function isAllowed(comment: Comment): boolean {
      const isShebang = sourceCode.text.startsWith('#!') && comment.loc?.start.line === 1;
      const isTopOfFileReference =
        comment.type === 'Line' && tripleSlashReferencePattern.test(comment.value) && (comment.range?.[0] ?? Number.POSITIVE_INFINITY) < firstTokenStart;
      const isDeprecatedAboveDeclaration = isDeprecatedOnlyJsDoc(comment) && commentsAboveDeclarations.has(comment);
      return isShebang || isTopOfFileReference || isDeprecatedAboveDeclaration;
    }

    return {
      [declarationSelector](node: Rule.Node) {
        const commentAbove = sourceCode.getCommentsBefore(node).at(-1);
        const startsOnNextLine = commentAbove?.loc?.end.line === (node.loc?.start.line ?? 0) - 1;
        if (commentAbove !== undefined && startsOnNextLine) {
          commentsAboveDeclarations.add(commentAbove);
        }
      },
      'Program:exit'() {
        sourceCode
          .getAllComments()
          .filter((comment) => !isAllowed(comment))
          .forEach((comment) => {
            context.report({ loc: comment.loc ?? sourceCode.ast.loc, messageId: 'noComments' });
          });
      },
    };
  },
};
