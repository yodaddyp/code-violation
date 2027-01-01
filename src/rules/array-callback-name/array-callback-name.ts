import type { Rule } from 'eslint';
import type { CallExpression, MemberExpression, Node } from 'estree';
import { arrayCallbackCall, type ArrayCallbackRole } from '../../array-callback-call.ts';

type NamedRole = Exclude<ArrayCallbackRole, 'none'>;

interface NamingRule {
  readonly pattern: RegExp;
  readonly messageId: string;
}

const byPrefixPattern = /^by[A-Z]/;
const wherePrefixPattern = /^where[A-Z]/;
const toPrefixPattern = /^to[A-Z]/;
const intoPrefixPattern = /^into[A-Z]/;

const namingRuleByRole: Readonly<Record<NamedRole, NamingRule>> = {
  by: { pattern: byPrefixPattern, messageId: 'nameSortCallback' },
  where: { pattern: wherePrefixPattern, messageId: 'nameConditionCallback' },
  to: { pattern: toPrefixPattern, messageId: 'nameMappingCallback' },
  into: { pattern: intoPrefixPattern, messageId: 'nameReducerCallback' },
};

const builtInNamesAllowedAsCallback: ReadonlySet<string> = new Set(['Boolean', 'String', 'Number']);

function propertyNameOf(member: Readonly<MemberExpression>): string | undefined {
  return !member.computed && member.property.type === 'Identifier' ? member.property.name : undefined;
}

function calleeNameOf(call: Readonly<CallExpression>): string | undefined {
  if (call.callee.type === 'Identifier') {
    return call.callee.name;
  }
  return call.callee.type === 'MemberExpression' ? propertyNameOf(call.callee) : undefined;
}

function checkedNameOf(callback: Node): string | undefined {
  if (callback.type === 'Identifier') {
    return callback.name;
  }
  if (callback.type === 'MemberExpression') {
    return propertyNameOf(callback);
  }
  return callback.type === 'CallExpression' ? calleeNameOf(callback) : undefined;
}

export const arrayCallbackName: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      nameSortCallback: 'Name a sort callback with the by prefix, for example users.toSorted(byName).',
      nameConditionCallback: "Name a condition callback with the where prefix, for example users.filter(whereStatus('active')).",
      nameMappingCallback: 'Name a mapping callback with the to prefix, for example users.map(toName).',
      nameReducerCallback: 'Name a reducer callback with the into prefix, for example lineItems.reduce(intoTotal, 0).',
    },
  },
  create(context) {
    return {
      CallExpression(node) {
        const arrayCall = arrayCallbackCall(node);
        if (arrayCall === undefined) {
          return;
        }
        const { callback, role } = arrayCall;
        if (role === 'none') {
          return;
        }
        const name = checkedNameOf(callback);
        if (name === undefined || builtInNamesAllowedAsCallback.has(name)) {
          return;
        }
        const namingRule = namingRuleByRole[role];
        if (!namingRule.pattern.test(name)) {
          context.report({ node: callback, messageId: namingRule.messageId });
        }
      },
    };
  },
};
