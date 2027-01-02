import type { Rule, Scope, SourceCode } from 'eslint';
import type { AssignmentProperty, CallExpression, ExportSpecifier, Identifier, ImportDeclaration, ImportSpecifier, Literal, MemberExpression, Node, RestElement, VariableDeclarator } from 'estree';

const noRenderHookMessage =
  "Do not test a hook on its own with renderHook. Render the component that uses the hook, then assert what the user sees.";

const hookName = 'renderHook';

interface HookBindings {
  readonly hookVariables: Scope.Variable[];
  readonly importedObjectVariables: Scope.Variable[];
}

function moduleExportName(name: Identifier | Literal): unknown {
  return name.type === 'Identifier' ? name.name : name.value;
}

function importedName(specifier: ImportSpecifier): unknown {
  return moduleExportName(specifier.imported);
}

function isDefaultImportNamedHook(specifier: ImportDeclaration['specifiers'][number]): boolean {
  const isDefaultExport = specifier.type === 'ImportDefaultSpecifier' || (specifier.type === 'ImportSpecifier' && importedName(specifier) === 'default');
  return isDefaultExport && specifier.local.name === hookName;
}

function isHookImport(specifier: ImportDeclaration['specifiers'][number]): boolean {
  const isNamedHook = specifier.type === 'ImportSpecifier' && importedName(specifier) === hookName;
  return isNamedHook || isDefaultImportNamedHook(specifier);
}

function isHookReExport(specifier: ExportSpecifier): boolean {
  const sourceName = moduleExportName(specifier.local);
  const isDefaultReExportNamedHook = sourceName === 'default' && moduleExportName(specifier.exported) === hookName;
  return sourceName === hookName || isDefaultReExportNamedHook;
}

function isHookKey(key: Node, isComputed: boolean): boolean {
  const isNamedKey = key.type === 'Identifier' && !isComputed && key.name === hookName;
  const isStringKey = key.type === 'Literal' && key.value === hookName;
  return isNamedKey || isStringKey;
}

function isHookProperty(member: MemberExpression): boolean {
  return isHookKey(member.property, member.computed);
}

function isNode(value: unknown): value is Node {
  return typeof value === 'object' && value !== null && 'type' in value && typeof value.type === 'string';
}

function parentOf(node: Readonly<{ type: string }>): Node | undefined {
  const parent = 'parent' in node ? node.parent : undefined;
  return isNode(parent) ? parent : undefined;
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

function variableNamed(name: string | undefined): (variable: Scope.Variable) => boolean {
  return (variable) => variable.name === name;
}

function variablesNamed(sourceCode: SourceCode, declarator: VariableDeclarator, identifier: Identifier | undefined): Scope.Variable[] {
  return sourceCode.getDeclaredVariables(declarator).filter(variableNamed(identifier?.name));
}

function variableReferences(variable: Scope.Variable): Scope.Reference[] {
  return variable.references;
}

function reportHook(context: Rule.RuleContext, node: Node): void {
  context.report({ node, messageId: 'noRenderHook' });
}

function collectHookImports(node: Rule.Node, context: Rule.RuleContext, bindings: HookBindings): void {
  if (node.type !== 'ImportDeclaration') {
    return;
  }
  for (const specifier of node.specifiers) {
    const variables = context.sourceCode.getDeclaredVariables(specifier);
    if (isHookImport(specifier)) {
      reportHook(context, specifier);
      bindings.hookVariables.push(...variables);
    } else {
      bindings.importedObjectVariables.push(...variables);
    }
  }
}

function reportHookReExports(node: Rule.Node, context: Rule.RuleContext): void {
  if (node.type !== 'ExportNamedDeclaration' || !node.source) {
    return;
  }
  const hookReExports = node.specifiers.filter(isHookReExport);
  for (const specifier of hookReExports) {
    reportHook(context, specifier);
  }
}

function hookMemberRead(identifier: Identifier): MemberExpression | undefined {
  const parent = parentOf(identifier);
  return parent?.type === 'MemberExpression' && parent.object === identifier && isHookProperty(parent) ? parent : undefined;
}

function hookDestructuring(identifier: Identifier): VariableDeclarator | undefined {
  const parent = parentOf(identifier);
  return parent?.type === 'VariableDeclarator' && parent.init === identifier && parent.id.type === 'ObjectPattern' ? parent : undefined;
}

function hookPatternProperties(declarator: VariableDeclarator): AssignmentProperty[] {
  return declarator.id.type === 'ObjectPattern' ? declarator.id.properties.filter(isHookPatternProperty) : [];
}

function reportHookMemberRead(member: MemberExpression, context: Rule.RuleContext): void {
  const call = callWithCallee(member, parentOf(member));
  reportHook(context, call ?? member);
}

function reportHookDestructuring(declarator: VariableDeclarator, context: Rule.RuleContext): void {
  for (const property of hookPatternProperties(declarator)) {
    reportHook(context, property);
  }
}

function aliasesOfHookMember(member: MemberExpression, sourceCode: SourceCode): Scope.Variable[] {
  const parent = parentOf(member);
  const isAliasDeclarator = parent?.type === 'VariableDeclarator' && parent.init === member && parent.id.type === 'Identifier';
  return isAliasDeclarator ? sourceCode.getDeclaredVariables(parent) : [];
}

function aliasVariablesOfPropertyIn(declarator: VariableDeclarator, sourceCode: SourceCode): (property: AssignmentProperty) => Scope.Variable[] {
  return (property) => variablesNamed(sourceCode, declarator, boundIdentifier(property));
}

function aliasesOfHookDestructuring(declarator: VariableDeclarator, sourceCode: SourceCode): Scope.Variable[] {
  return hookPatternProperties(declarator).flatMap(aliasVariablesOfPropertyIn(declarator, sourceCode));
}

function referencedIdentifier({ identifier }: Scope.Reference): Identifier | undefined {
  return identifier.type === 'Identifier' ? identifier : undefined;
}

interface HookRead {
  readonly member: MemberExpression | undefined;
  readonly declarator: VariableDeclarator | undefined;
}

function classifyHookRead(reference: Scope.Reference): HookRead {
  const identifier = referencedIdentifier(reference);
  return {
    member: identifier && hookMemberRead(identifier),
    declarator: identifier && hookDestructuring(identifier),
  };
}

function reportHookRead({ member, declarator }: HookRead, context: Rule.RuleContext): void {
  if (member) {
    reportHookMemberRead(member, context);
  }
  if (declarator) {
    reportHookDestructuring(declarator, context);
  }
}

function aliasesOfHookRead({ member, declarator }: HookRead, sourceCode: SourceCode): Scope.Variable[] {
  return [
    ...(member ? aliasesOfHookMember(member, sourceCode) : []),
    ...(declarator ? aliasesOfHookDestructuring(declarator, sourceCode) : []),
  ];
}

function aliasesOfHookReadIn(sourceCode: SourceCode): (hookRead: HookRead) => Scope.Variable[] {
  return (hookRead) => aliasesOfHookRead(hookRead, sourceCode);
}

function reportHookCalls(variables: readonly Scope.Variable[], context: Rule.RuleContext): void {
  for (const { identifier } of variables.flatMap(variableReferences)) {
    const call = callWithCallee(identifier, parentOf(identifier));
    if (call) {
      reportHook(context, call);
    }
  }
}

function reportHookUsages(context: Rule.RuleContext, bindings: HookBindings): void {
  const hookReads = bindings.importedObjectVariables.flatMap((variable) => variable.references).map(classifyHookRead);
  for (const hookRead of hookReads) {
    reportHookRead(hookRead, context);
  }
  const aliasVariables = hookReads.flatMap(aliasesOfHookReadIn(context.sourceCode));
  reportHookCalls([...bindings.hookVariables, ...aliasVariables], context);
}

export const noRenderHook: Rule.RuleModule = {
  meta: {
    type: 'problem',
    schema: [],
    messages: { noRenderHook: noRenderHookMessage },
  },
  create(context) {
    const bindings: HookBindings = { hookVariables: [], importedObjectVariables: [] };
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
