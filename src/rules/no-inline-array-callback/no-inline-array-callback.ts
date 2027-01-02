import type { Rule } from 'eslint';
import type { ArrowFunctionExpression, FunctionExpression, Node, Pattern, Property, RestElement } from 'estree';
import { arrayReceiverCheckOf } from '../../utils/array-receiver-check-of.ts';
import { arrayCallbackCall, type ArrayCallbackCall } from '../../utils/array-callback-call.ts';
import { isNodeOfType } from '../../utils/is-node-of-type.ts';
import { propertyNameOf } from '../../utils/property-name-of.ts';
import type { SyntaxNode } from '../../utils/is-syntax-node.ts';
import { staticKeyNameOf } from '../../utils/static-key-name-of.ts';
import { toCandidateCallbacks } from '../../utils/to-candidate-callbacks.ts';
import { transparentWrapperTypes } from '../../utils/transparent-wrapper-types.ts';
import { withoutWrappers } from '../../utils/without-wrappers.ts';

const noInlineArrayCallbackMessage =
  'Do not write a function inside an array method call. Pass a named function, for example users.filter(isActive).map(toName). If the function needs an outer value, name a function that returns it, for example users.filter(whereNotIn(selectedIds)). To render a list, an arrow that returns one JSX element is allowed.';

const jsxBodyTypes: ReadonlySet<string> = new Set(['JSXElement', 'JSXFragment']);

type InlineFunction = ArrowFunctionExpression | FunctionExpression;

function isInlineFunction(node: Node): node is InlineFunction {
  return node.type === 'ArrowFunctionExpression' || node.type === 'FunctionExpression';
}

function hasJsxBody(arrow: ArrowFunctionExpression): boolean {
  return jsxBodyTypes.has(arrow.body.type);
}

function isPropertyOf(node: SyntaxNode, objectName: string): boolean {
  return (
    isNodeOfType(node, 'MemberExpression') &&
    propertyNameOf(node) !== undefined &&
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
  const value = property?.type === 'Property' && staticKeyNameOf(property) !== undefined ? property.value : undefined;
  return value?.type === 'Identifier' ? value.name : undefined;
}

function isOneStepPluck(arrow: ArrowFunctionExpression): boolean {
  const parameter = singleParameterOf(arrow);
  if (parameter === undefined) {
    return false;
  }
  const body = withoutWrappers(arrow.body, transparentWrapperTypes);
  if (parameter.type === 'Identifier') {
    return isPropertyOf(body, parameter.name);
  }
  const valueName = valueNameOfSingleProperty(parameter);
  return valueName !== undefined && isNodeOfType(body, 'Identifier') && body.name === valueName;
}

function isMapperOrKeyFunction({ role, isKeyFunction }: ArrayCallbackCall): boolean {
  return role === 'to' || isKeyFunction;
}

function isAllowedPluck(arrow: ArrowFunctionExpression, arrayCall: ArrayCallbackCall): boolean {
  return isMapperOrKeyFunction(arrayCall) && isOneStepPluck(arrow);
}

function isAllowedCallback(callback: InlineFunction, arrayCall: ArrayCallbackCall): boolean {
  return callback.type === 'ArrowFunctionExpression' && (hasJsxBody(callback) || isAllowedPluck(callback, arrayCall));
}

export const noInlineArrayCallback: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: { noInlineArrayCallback: noInlineArrayCallbackMessage },
  },
  create(context) {
    const isArrayReceiver = arrayReceiverCheckOf(context);
    return {
      CallExpression(node) {
        const arrayCall = arrayCallbackCall(node, isArrayReceiver);
        if (arrayCall === undefined) {
          return;
        }
        for (const callback of toCandidateCallbacks(arrayCall.callback)) {
          if (isInlineFunction(callback) && !isAllowedCallback(callback, arrayCall)) {
            context.report({ node: callback, messageId: 'noInlineArrayCallback' });
          }
        }
      },
    };
  },
};
