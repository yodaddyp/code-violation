import type { Rule } from 'eslint';
import type { ArrowFunctionExpression, CallExpression, FunctionExpression, Node, Pattern, Property, RestElement } from 'estree';

const noInlineArrayCallbackMessage =
  'Do not write a function inside an array method call. Pass a named function, for example users.filter(isActive).map(toName). If the function needs an outer value, name a function that returns it, for example users.filter(isNotIn(selectedIds)). To render a list, an arrow that returns one JSX element is allowed.';

const arrayCallbackMethodNames: ReadonlySet<string> = new Set([
  'map',
  'filter',
  'find',
  'findIndex',
  'findLast',
  'findLastIndex',
  'some',
  'every',
  'flatMap',
  'reduce',
  'reduceRight',
  'forEach',
  'toSorted',
  'sort',
]);

const jsxBodyTypes: ReadonlySet<string> = new Set(['JSXElement', 'JSXFragment']);

type InlineFunction = ArrowFunctionExpression | FunctionExpression;

function calledMethodName(call: CallExpression): string | undefined {
  const { callee } = call;
  return callee.type === 'MemberExpression' && !callee.computed && callee.property.type === 'Identifier'
    ? callee.property.name
    : undefined;
}

function isInlineFunction(node: Node | undefined): node is InlineFunction {
  return node?.type === 'ArrowFunctionExpression' || node?.type === 'FunctionExpression';
}

function hasJsxBody(arrow: ArrowFunctionExpression): boolean {
  return jsxBodyTypes.has(arrow.body.type);
}

function unwrapChain(node: Node): Node {
  return node.type === 'ChainExpression' ? node.expression : node;
}

function isPropertyOf(node: Node, objectName: string): boolean {
  return (
    node.type === 'MemberExpression' &&
    !node.computed &&
    node.property.type === 'Identifier' &&
    node.object.type === 'Identifier' &&
    node.object.name === objectName
  );
}

function singleParameterOf(arrow: ArrowFunctionExpression): Pattern | undefined {
  return arrow.params.length === 1 ? arrow.params[0] : undefined;
}

function singlePropertyOf(pattern: Pattern): Property | RestElement | undefined {
  return pattern.type === 'ObjectPattern' && pattern.properties.length === 1 ? pattern.properties[0] : undefined;
}

function valueNameOfSingleProperty(pattern: Pattern): string | undefined {
  const property = singlePropertyOf(pattern);
  const value = property?.type === 'Property' && !property.computed && property.key.type === 'Identifier' ? property.value : undefined;
  return value?.type === 'Identifier' ? value.name : undefined;
}

function isOneStepPluck(arrow: ArrowFunctionExpression): boolean {
  const parameter = singleParameterOf(arrow);
  if (parameter === undefined) {
    return false;
  }
  const body = unwrapChain(arrow.body);
  if (parameter.type === 'Identifier') {
    return isPropertyOf(body, parameter.name);
  }
  const valueName = valueNameOfSingleProperty(parameter);
  return valueName !== undefined && body.type === 'Identifier' && body.name === valueName;
}

function isAllowedCallback(callback: InlineFunction): boolean {
  return callback.type === 'ArrowFunctionExpression' && (hasJsxBody(callback) || isOneStepPluck(callback));
}

export const noInlineArrayCallback: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: { noInlineArrayCallback: noInlineArrayCallbackMessage },
  },
  create(context) {
    return {
      CallExpression(node) {
        const methodName = calledMethodName(node);
        const [callback] = node.arguments;
        const isReportedCallback =
          methodName !== undefined &&
          arrayCallbackMethodNames.has(methodName) &&
          isInlineFunction(callback) &&
          !isAllowedCallback(callback);
        if (isReportedCallback) {
          context.report({ node: callback, messageId: 'noInlineArrayCallback' });
        }
      },
    };
  },
};
