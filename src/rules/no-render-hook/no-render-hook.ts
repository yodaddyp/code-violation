import type { Rule, Scope, SourceCode } from 'eslint';
import type { AssignmentProperty, CallExpression, ExportSpecifier, Identifier, ImportSpecifier, Literal, MemberExpression, Node, RestElement, VariableDeclarator } from 'estree';

const noRenderHookMessage =
  "Do not test a hook on its own with renderHook. Render the component that uses the hook, then assert what the user sees, for example setupTest() then iSeeTheAlertMessage('Saved').";

const hookName = 'renderHook';

const testingLibraryPackages: ReadonlySet<unknown> = new Set([
  '@testing-library/react',
  '@testing-library/react-hooks',
  '@testing-library/preact',
  'vitest-browser-react',
]);

interface HookBindings {
  readonly hookVariables: Scope.Variable[];
  readonly namespaceVariables: Scope.Variable[];
}

function isRelativePath(source: unknown): boolean {
  return typeof source === 'string' && (source.startsWith('.') || source.startsWith('/'));
}

function isHookImportSource(source: unknown): boolean {
  return testingLibraryPackages.has(source) || isRelativePath(source);
}

function moduleExportName(name: Identifier | Literal): unknown {
  return name.type === 'Identifier' ? name.name : name.value;
}

function importedName(specifier: ImportSpecifier): unknown {
  return moduleExportName(specifier.imported);
}

function exportedName(specifier: ExportSpecifier): unknown {
  return moduleExportName(specifier.local);
}

function isHookKey(key: Node, isComputed: boolean): boolean {
  const isNamedKey = key.type === 'Identifier' && !isComputed && key.name === hookName;
  const isStringKey = key.type === 'Literal' && key.value === hookName;
  return isNamedKey || isStringKey;
}

function isHookProperty(member: MemberExpression): boolean {
  return isHookKey(member.property, member.computed);
}

function parentOf(node: Readonly<{ type: string }>): Node | undefined {
  return (node as Rule.Node).parent ?? undefined;
}

function callWithCallee(callee: unknown, parent: Node | undefined): CallExpression | undefined {
  return parent?.type === 'CallExpression' && parent.callee === callee ? parent : undefined;
}

function isHookPatternProperty(property: AssignmentProperty | RestElement): property is AssignmentProperty {
  return property.type === 'Property' && isHookKey(property.key, property.computed);
}

function boundIdentifier(property: AssignmentProperty): Identifier | undefined {
  const { value } = property;
  const target = value.type === 'AssignmentPattern' ? value.left : value;
  return target.type === 'Identifier' ? target : undefined;
}

function variablesNamed(sourceCode: SourceCode, declarator: VariableDeclarator, identifier: Identifier | undefined): Scope.Variable[] {
  return sourceCode.getDeclaredVariables(declarator).filter((variable) => variable.name === identifier?.name);
}

function collectHookImports(node: Rule.Node, context: Rule.RuleContext, bindings: HookBindings): void {
  if (node.type !== 'ImportDeclaration' || !isHookImportSource(node.source.value)) {
    return;
  }
  node.specifiers.forEach((specifier) => {
    const variables = context.sourceCode.getDeclaredVariables(specifier);
    if (specifier.type === 'ImportSpecifier' && importedName(specifier) === hookName) {
      context.report({ node: specifier, messageId: 'noRenderHook' });
      bindings.hookVariables.push(...variables);
    }
    if (specifier.type === 'ImportNamespaceSpecifier') {
      bindings.namespaceVariables.push(...variables);
    }
  });
}

function reportHookReExports(node: Rule.Node, context: Rule.RuleContext): void {
  if (node.type !== 'ExportNamedDeclaration' || !testingLibraryPackages.has(node.source?.value)) {
    return;
  }
  node.specifiers
    .filter((specifier) => exportedName(specifier) === hookName)
    .forEach((specifier) => {
      context.report({ node: specifier, messageId: 'noRenderHook' });
    });
}

function reportNamespaceMember(member: MemberExpression, context: Rule.RuleContext): Scope.Variable[] {
  const parent = parentOf(member);
  const call = callWithCallee(member, parent);
  if (call) {
    context.report({ node: call, messageId: 'noRenderHook' });
    return [];
  }
  context.report({ node: member, messageId: 'noRenderHook' });
  const isAliasDeclarator = parent?.type === 'VariableDeclarator' && parent.init === member && parent.id.type === 'Identifier';
  return isAliasDeclarator ? context.sourceCode.getDeclaredVariables(parent) : [];
}

function reportNamespaceDestructuring(declarator: VariableDeclarator, context: Rule.RuleContext): Scope.Variable[] {
  if (declarator.id.type !== 'ObjectPattern') {
    return [];
  }
  return declarator.id.properties.filter(isHookPatternProperty).flatMap((property) => {
    context.report({ node: property, messageId: 'noRenderHook' });
    return variablesNamed(context.sourceCode, declarator, boundIdentifier(property));
  });
}

function reportNamespaceReference(reference: Scope.Reference, context: Rule.RuleContext): Scope.Variable[] {
  const { identifier } = reference;
  if (identifier.type !== 'Identifier') {
    return [];
  }
  const parent = parentOf(identifier);
  if (parent?.type === 'MemberExpression' && parent.object === identifier && isHookProperty(parent)) {
    return reportNamespaceMember(parent, context);
  }
  if (parent?.type === 'VariableDeclarator' && parent.init === identifier) {
    return reportNamespaceDestructuring(parent, context);
  }
  return [];
}

function reportHookCalls(variables: readonly Scope.Variable[], context: Rule.RuleContext): void {
  variables
    .flatMap((variable) => variable.references)
    .forEach(({ identifier }) => {
      const call = callWithCallee(identifier, parentOf(identifier));
      if (call) {
        context.report({ node: call, messageId: 'noRenderHook' });
      }
    });
}

function reportHookUsages(context: Rule.RuleContext, bindings: HookBindings): void {
  if (bindings.hookVariables.length === 0 && bindings.namespaceVariables.length === 0) {
    return;
  }
  const aliasVariables = bindings.namespaceVariables
    .flatMap((variable) => variable.references)
    .flatMap((reference) => reportNamespaceReference(reference, context));
  reportHookCalls([...bindings.hookVariables, ...aliasVariables], context);
}

export const noRenderHook: Rule.RuleModule = {
  meta: {
    type: 'problem',
    schema: [],
    messages: { noRenderHook: noRenderHookMessage },
  },
  create(context) {
    const bindings: HookBindings = { hookVariables: [], namespaceVariables: [] };
    return {
      ImportDeclaration: (node: Rule.Node) => {
        collectHookImports(node, context, bindings);
      },
      ExportNamedDeclaration: (node: Rule.Node) => {
        reportHookReExports(node, context);
      },
      'Program:exit': () => {
        reportHookUsages(context, bindings);
      },
    };
  },
};
