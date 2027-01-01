import type { Rule } from 'eslint';
import type { Comment } from 'estree';

const noCommentsMessage =
  'Do not write comments. Put the meaning in a name: extract a named function or a named value. Put the reason for a change in the commit message, and prove behaviour with a test. When a directive comment hides an error, fix the error instead.';

const tripleSlashReferencePattern = /^\/\s*<reference\s+(types|path|lib)="[^"]*"\s*\/>\s*$/;
const deprecationNoticePattern = /^\*[ \t]*@deprecated[ \t]+[^@\s][^@\n]*$/;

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

function isDeprecationNotice(comment: Comment): boolean {
  return comment.type === 'Block' && deprecationNoticePattern.test(comment.value.trimEnd());
}

export const noComments: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: { noComments: noCommentsMessage },
  },
  create(context) {
    const { sourceCode } = context;
    const firstTokenStart = sourceCode.ast.tokens[0]?.range[0] ?? Infinity;
    const commentsAboveDeclarations = new Set<Comment>();

    function isAllowed(comment: Comment): boolean {
      const isShebang = sourceCode.text.startsWith('#!') && comment.loc?.start.line === 1;
      const isTopOfFileReference =
        comment.type === 'Line' && tripleSlashReferencePattern.test(comment.value) && (comment.range?.[0] ?? Infinity) < firstTokenStart;
      const isDeprecatedAboveDeclaration = isDeprecationNotice(comment) && commentsAboveDeclarations.has(comment);
      return isShebang || isTopOfFileReference || isDeprecatedAboveDeclaration;
    }

    function whereDisallowed(comment: Comment): boolean {
      return !isAllowed(comment);
    }

    function reportDisallowedComment(comment: Comment): void {
      context.report({ loc: comment.loc ?? sourceCode.ast.loc, messageId: 'noComments' });
    }

    function reportDisallowedComments(): void {
      sourceCode.getAllComments().filter(whereDisallowed).forEach(reportDisallowedComment);
    }

    return {
      [declarationSelector](node: Rule.Node) {
        const commentAbove = sourceCode.getCommentsBefore(node).at(-1);
        const isDirectlyAbove = commentAbove?.loc?.end.line === (node.loc?.start.line ?? 0) - 1;
        if (commentAbove !== undefined && isDirectlyAbove) {
          commentsAboveDeclarations.add(commentAbove);
        }
      },
      'Program:exit': reportDisallowedComments,
    };
  },
};
