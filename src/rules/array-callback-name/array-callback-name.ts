import type { Rule, Scope } from 'eslint';
import type { CallExpression, Identifier, Node } from 'estree';
import { arrayReceiverCheckOf } from '../../utils/array-receiver-check-of.ts';
import { arrayCallbackCall, type ArrayCallbackRole } from '../../utils/array-callback-call.ts';
import { isNodeOfType } from '../../utils/is-node-of-type.ts';
import type { SyntaxNode } from '../../utils/is-syntax-node.ts';
import { propertyNameOf } from '../../utils/property-name-of.ts';
import { toCandidateCallbacks } from '../../utils/to-candidate-callbacks.ts';
import { transparentWrapperTypes } from '../../utils/transparent-wrapper-types.ts';
import { withoutWrappers } from '../../utils/without-wrappers.ts';

type NamedRole = Exclude<ArrayCallbackRole, 'none'>;

interface NamingRule {
  readonly pattern: RegExp;
  readonly messageId: string;
}

const byPrefixPattern = /^by[A-Z]/;
const unicornBooleanPrefixes = ['is', 'are', 'has', 'have', 'can', 'should', 'was', 'were', 'does', 'did', 'will', 'requires'];
const conditionPrefixPattern = new RegExp(`^(?:where|${unicornBooleanPrefixes.join('|')})[A-Z]`, 'u');
const factoryConditionPrefixPattern = /^where[A-Z]/;
const toPrefixPattern = /^to[A-Z]/;
const intoPrefixPattern = /^into[A-Z]/;

const namingRuleByRole: Readonly<Record<NamedRole, NamingRule>> = {
  by: { pattern: byPrefixPattern, messageId: 'nameSortCallback' },
  where: { pattern: conditionPrefixPattern, messageId: 'nameConditionCallback' },
  to: { pattern: toPrefixPattern, messageId: 'nameMappingCallback' },
  into: { pattern: intoPrefixPattern, messageId: 'nameReducerCallback' },
};

function withoutTransparentWrappers(node: Node): SyntaxNode {
  return withoutWrappers(node, transparentWrapperTypes);
}

function referenceNameOf(node: SyntaxNode): string | undefined {
  if (isNodeOfType(node, 'Identifier')) {
    return node.name;
  }
  return isNodeOfType(node, 'MemberExpression') ? propertyNameOf(node) : undefined;
}

function boundFunctionOf(call: Readonly<CallExpression>): Node | undefined {
  return call.callee.type === 'MemberExpression' && propertyNameOf(call.callee) === 'bind' ? call.callee.object : undefined;
}

function calleeNameOf(call: Readonly<CallExpression>): string | undefined {
  const boundFunction = boundFunctionOf(call);
  return referenceNameOf(withoutTransparentWrappers(boundFunction ?? call.callee));
}

function checkedNameOf(callback: Node): string | undefined {
  return callback.type === 'CallExpression' ? calleeNameOf(callback) : referenceNameOf(callback);
}

function isFactoryCall(callback: Node): boolean {
  return callback.type === 'CallExpression' && boundFunctionOf(callback) === undefined;
}

function prefixPatternOf(role: NamedRole, callback: Node): RegExp {
  return role === 'where' && isFactoryCall(callback) ? factoryConditionPrefixPattern : namingRuleByRole[role].pattern;
}

function rootIdentifierOf(node: Node): Identifier | undefined {
  const unwrapped = withoutTransparentWrappers(node);
  if (isNodeOfType(unwrapped, 'Identifier')) {
    return unwrapped;
  }
  if (isNodeOfType(unwrapped, 'MemberExpression')) {
    return rootIdentifierOf(unwrapped.object);
  }
  return isNodeOfType(unwrapped, 'CallExpression') ? rootIdentifierOf(unwrapped.callee) : undefined;
}

function declarationCountOf(identifier: Readonly<Identifier>, context: Readonly<Rule.RuleContext>): number {
  const isReferenceToIdentifier = (reference: Readonly<Scope.Reference>): boolean => reference.identifier === identifier;
  const reference = context.sourceCode.getScope(identifier).references.find(isReferenceToIdentifier);
  return reference?.resolved?.defs.length ?? 0;
}

function whereUndeclaredInFile(context: Readonly<Rule.RuleContext>): (callback: Node) => boolean {
  return function isUndeclaredInFile(callback) {
    const root = rootIdentifierOf(callback);
    return root !== undefined && declarationCountOf(root, context) === 0;
  };
}

function whereMisnamedAs(role: NamedRole, context: Readonly<Rule.RuleContext>): (callback: Node) => boolean {
  const isUndeclaredInFile = whereUndeclaredInFile(context);
  return function isMisnamed(callback) {
    const name = checkedNameOf(callback);
    return name !== undefined && !prefixPatternOf(role, callback).test(name) && !isUndeclaredInFile(callback);
  };
}

function isNamedRole(role: ArrayCallbackRole): role is NamedRole {
  return role !== 'none';
}

export const arrayCallbackName: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      nameSortCallback: 'Name a sort or grouping callback with the by prefix, for example users.toSorted(byName) or Object.groupBy(users, byRole).',
      nameConditionCallback:
        "Name a condition callback with a boolean prefix such as is or has, or name a factory with the where prefix, for example users.filter(isActive) or users.filter(whereStatus('active')).",
      nameMappingCallback: 'Name a mapping callback with the to prefix, for example users.map(toName).',
      nameReducerCallback: 'Name a reducer callback with the into prefix, for example lineItems.reduce(intoTotal, 0).',
    },
  },
  create(context) {
    const isArrayReceiver = arrayReceiverCheckOf(context);
    return {
      CallExpression(node) {
        const arrayCall = arrayCallbackCall(node, isArrayReceiver);
        if (arrayCall === undefined || !isNamedRole(arrayCall.role)) {
          return;
        }
        const { messageId } = namingRuleByRole[arrayCall.role];
        const isMisnamed = whereMisnamedAs(arrayCall.role, context);
        for (const callback of toCandidateCallbacks(arrayCall.callback)) {
          if (isMisnamed(callback)) {
            context.report({ node: callback, messageId });
          }
        }
      },
    };
  },
};
