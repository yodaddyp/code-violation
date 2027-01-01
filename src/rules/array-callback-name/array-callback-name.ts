import type { Rule } from 'eslint';
import type { CallExpression, Node } from 'estree';
import { arrayReceiverCheckOf } from '../../array-receiver-check-of.ts';
import { arrayCallbackCall, type ArrayCallbackRole } from '../../array-callback-call.ts';
import { propertyNameOf } from '../../property-name-of.ts';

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

const transparentWrapperTypes: ReadonlySet<string> = new Set(['ChainExpression', 'TSAsExpression', 'TSNonNullExpression', 'TSSatisfiesExpression']);

interface TransparentWrapper {
  readonly expression: Node;
}

function withoutTransparentWrappers(node: Node): Node {
  return transparentWrapperTypes.has(node.type) ? withoutTransparentWrappers((node as unknown as TransparentWrapper).expression) : node;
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
  return referenceNameOf(boundFunction === undefined ? call.callee : withoutTransparentWrappers(boundFunction));
}

function checkedNameOf(callback: Node): string | undefined {
  const unwrapped = withoutTransparentWrappers(callback);
  return unwrapped.type === 'CallExpression' ? calleeNameOf(unwrapped) : referenceNameOf(unwrapped);
}

function isFactoryCall(callback: Node): boolean {
  const unwrapped = withoutTransparentWrappers(callback);
  return unwrapped.type === 'CallExpression' && boundFunctionOf(unwrapped) === undefined;
}

function prefixPatternOf(role: NamedRole, callback: Node): RegExp {
  return role === 'where' && isFactoryCall(callback) ? factoryConditionPrefixPattern : namingRuleByRole[role].pattern;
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
        if (!prefixPatternOf(role, callback).test(name)) {
          context.report({ node: callback, messageId: namingRuleByRole[role].messageId });
        }
      },
    };
  },
};
