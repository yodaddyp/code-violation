import type { Rule } from 'eslint';
import type { CallExpression, LogicalExpression, Node } from 'estree';
import { arrayReceiverCheckOf } from '../../array-receiver-check-of.ts';
import { arrayCallbackCall, type ArrayCallbackRole } from '../../array-callback-call.ts';
import { propertyNameOf } from '../../property-name-of.ts';
import { transparentWrapperTypes } from '../../transparent-wrapper-types.ts';
import { withoutWrappers } from '../../without-wrappers.ts';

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

const builtInNamesAllowedAsCallback: ReadonlySet<string> = new Set(['Boolean', 'String', 'Number']);

function withoutTransparentWrappers(node: Node): Node {
  return withoutWrappers(node, transparentWrapperTypes);
}

function referenceNameOf(node: Node): string | undefined {
  if (node.type === 'Identifier') {
    return node.name;
  }
  return node.type === 'MemberExpression' ? propertyNameOf(node) : undefined;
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

function isFallbackOperator(operator: LogicalExpression['operator']): boolean {
  return operator === '??' || operator === '||';
}

function toCandidateCallbacks(callback: Node): Node[] {
  const unwrapped = withoutTransparentWrappers(callback);
  if (unwrapped.type === 'ConditionalExpression') {
    return [unwrapped.consequent, unwrapped.alternate].flatMap(toCandidateCallbacks);
  }
  if (unwrapped.type === 'LogicalExpression' && isFallbackOperator(unwrapped.operator)) {
    return [unwrapped.left, unwrapped.right].flatMap(toCandidateCallbacks);
  }
  return [unwrapped];
}

function whereMisnamedAs(role: NamedRole): (callback: Node) => boolean {
  return function isMisnamed(callback) {
    const name = checkedNameOf(callback);
    return name !== undefined && !builtInNamesAllowedAsCallback.has(name) && !prefixPatternOf(role, callback).test(name);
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
      nameSortCallback: 'Name a sort callback with the by prefix, for example users.toSorted(byName).',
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
        const isMisnamed = whereMisnamedAs(arrayCall.role);
        for (const callback of toCandidateCallbacks(arrayCall.callback)) {
          if (isMisnamed(callback)) {
            context.report({ node: callback, messageId });
          }
        }
      },
    };
  },
};
