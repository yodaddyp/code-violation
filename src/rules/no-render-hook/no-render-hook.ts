import type { Rule, Scope } from 'eslint';
import type { CallExpression, ImportSpecifier, MemberExpression } from 'estree';

const noRenderHookMessage =
  "Do not test a hook on its own with renderHook. Render the component that uses the hook, then assert what the user sees, for example setupTest() then iSeeTheAlertMessage('Saved').";

const hookName = 'renderHook';

const testingLibraryPackages: ReadonlySet<unknown> = new Set([
  '@testing-library/react',
  '@testing-library/react-hooks',
  '@testing-library/preact',
  'vitest-browser-react',
]);

function importedName(specifier: ImportSpecifier): unknown {
  return specifier.imported.type === 'Identifier' ? specifier.imported.name : specifier.imported.value;
}

function isHookProperty(member: MemberExpression): boolean {
  const { property, computed } = member;
  const isNamedProperty = property.type === 'Identifier' && !computed && property.name === hookName;
  const isStringProperty = property.type === 'Literal' && property.value === hookName;
  return isNamedProperty || isStringProperty;
}

function identifiersReferencing(variables: readonly Scope.Variable[]): ReadonlySet<unknown> {
  return new Set(variables.flatMap((variable) => variable.references.map((reference) => reference.identifier)));
}

function isHookCall(call: CallExpression, hookIdentifiers: ReadonlySet<unknown>, namespaceIdentifiers: ReadonlySet<unknown>): boolean {
  const { callee } = call;
  const isNamedHookCall = callee.type === 'Identifier' && hookIdentifiers.has(callee);
  const isNamespaceHookCall = callee.type === 'MemberExpression' && namespaceIdentifiers.has(callee.object) && isHookProperty(callee);
  return isNamedHookCall || isNamespaceHookCall;
}

export const noRenderHook: Rule.RuleModule = {
  meta: {
    type: 'problem',
    schema: [],
    messages: { noRenderHook: noRenderHookMessage },
  },
  create(context) {
    const { sourceCode } = context;
    const hookSpecifiers: ImportSpecifier[] = [];
    const hookVariables: Scope.Variable[] = [];
    const namespaceVariables: Scope.Variable[] = [];
    const calls: CallExpression[] = [];

    return {
      ImportDeclaration(node: Rule.Node) {
        if (node.type !== 'ImportDeclaration' || !testingLibraryPackages.has(node.source.value)) {
          return;
        }
        node.specifiers.forEach((specifier) => {
          const variables = sourceCode.getDeclaredVariables(specifier);
          if (specifier.type === 'ImportSpecifier' && importedName(specifier) === hookName) {
            hookSpecifiers.push(specifier);
            hookVariables.push(...variables);
          }
          if (specifier.type === 'ImportNamespaceSpecifier') {
            namespaceVariables.push(...variables);
          }
        });
      },
      CallExpression(node: Rule.Node) {
        if (node.type === 'CallExpression') {
          calls.push(node);
        }
      },
      'Program:exit': () => {
        const hookIdentifiers = identifiersReferencing(hookVariables);
        const namespaceIdentifiers = identifiersReferencing(namespaceVariables);
        hookSpecifiers.forEach((specifier) => {
          context.report({ node: specifier, messageId: 'noRenderHook' });
        });
        calls
          .filter((call) => isHookCall(call, hookIdentifiers, namespaceIdentifiers))
          .forEach((call) => {
            context.report({ node: call, messageId: 'noRenderHook' });
          });
      },
    };
  },
};
