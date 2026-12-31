import path from 'node:path';
import type { Rule, Scope } from 'eslint';
import type {
  ArrayPattern,
  ExportNamedDeclaration,
  ExportSpecifier,
  Node,
  ObjectPattern,
  Pattern,
  Program,
  VariableDeclarator,
} from 'estree';

const namedStyleMessage =
  'A file has one export that does work, and its name matches the file name. Move each extra export to its own file, named after it. Rename the export or the file when the names differ. Use a named export, not `export default`. Import from the source file instead of re-exporting it, except in an `index` file that holds only re-exports. Only types, enums and literal constants may sit next to the one export.';

const defaultStyleMessage =
  'A file has one export that does work, and it is the default export. Use `export default` for that export, not a named export. Move each extra export to its own file. Import from the source file instead of re-exporting it, except in an `index` file that holds only re-exports. Only types, enums and literal constants may sit next to the default export.';

const virtualFileNamePattern = /^<[^>]+>$/;
const declarationFileNamePattern = /\.d\.[cm]?ts$/;
const configFileNamePattern = /\.config\.[cm]?[jt]s$/;
const separatorPattern = /[^\p{L}\p{N}]+/gu;

interface SyntaxNode {
  type: string;
}

interface ExportEntry {
  node: Node;
  kind: 'default' | 'reexport' | 'reexportedDefault' | 'passthrough' | 'exportAssignment' | 'declaration';
  name: string | undefined;
}

function isSyntaxNode(value: unknown): value is SyntaxNode {
  return typeof value === 'object' && value !== null && 'type' in value && typeof value.type === 'string';
}

function childNode(node: object, key: string): SyntaxNode | undefined {
  const value: unknown = Reflect.get(node, key);
  return isSyntaxNode(value) ? value : undefined;
}

function syntaxNodeOrUndefined(item: unknown): SyntaxNode | undefined {
  return isSyntaxNode(item) ? item : undefined;
}

function childNodes(node: object, key: string): (SyntaxNode | undefined)[] {
  const value: unknown = Reflect.get(node, key);
  return Array.isArray(value) ? value.map(syntaxNodeOrUndefined) : [];
}

function stringProperty(node: object, key: string): string | undefined {
  const value: unknown = Reflect.get(node, key);
  return typeof value === 'string' ? value : undefined;
}

function nameOfIdentifier(node: SyntaxNode | undefined): string | undefined {
  return node?.type === 'Identifier' ? stringProperty(node, 'name') : undefined;
}

function nameOfDeclaration(declaration: object): string | undefined {
  const id = childNode(declaration, 'id');
  return nameOfIdentifier(id) ?? (id?.type === 'Literal' ? stringProperty(id, 'value') : undefined);
}

function definitionTypeOf(definition: Scope.Definition): string {
  return definition.type;
}

function isImportBindingDefinition(definition: Scope.Definition): boolean {
  return definitionTypeOf(definition) === 'ImportBinding';
}

function isTypeDefinitionKind(definitionType: string): boolean {
  return definitionType === 'Type';
}

function lettersOf(name: string): string {
  return name.replaceAll(separatorPattern, '').toLowerCase();
}

function baseNameWithoutExtension(filename: string): string {
  return path.basename(filename, path.extname(filename));
}

function isConstAssertion(node: SyntaxNode): boolean {
  const typeAnnotation = childNode(node, 'typeAnnotation');
  const typeName = typeAnnotation?.type === 'TSTypeReference' ? childNode(typeAnnotation, 'typeName') : undefined;
  return nameOfIdentifier(typeName) === 'const';
}

function isNumericLiteral(node: SyntaxNode | undefined): boolean {
  const value: unknown = node?.type === 'Literal' ? Reflect.get(node, 'value') : undefined;
  return typeof value === 'number' || typeof value === 'bigint';
}

const satisfiesOnlyWrapperTypes: ReadonlySet<string> = new Set(['TSSatisfiesExpression']);
const typeOnlyWrapperTypes: ReadonlySet<string> = new Set(['TSSatisfiesExpression', 'TSAsExpression', 'TSNonNullExpression']);

function withoutWrappers(node: SyntaxNode | undefined, wrapperTypes: ReadonlySet<string>): SyntaxNode | undefined {
  return node !== undefined && wrapperTypes.has(node.type) ? withoutWrappers(childNode(node, 'expression'), wrapperTypes) : node;
}

function isLiteralConstant(candidate: SyntaxNode | undefined, isInsideConstAssertion: boolean): boolean {
  const node = withoutWrappers(candidate, satisfiesOnlyWrapperTypes);
  const isLiteralElement = (element: SyntaxNode | undefined): boolean => isLiteralConstant(element, true);
  const isLiteralProperty = (property: SyntaxNode | undefined): boolean =>
    property?.type === 'Property' &&
    Reflect.get(property, 'computed') === false &&
    Reflect.get(property, 'kind') === 'init' &&
    Reflect.get(property, 'method') === false &&
    isLiteralConstant(childNode(property, 'value'), true);
  switch (node?.type) {
    case 'Literal': {
      return !('regex' in node);
    }
    case 'TemplateLiteral': {
      return childNodes(node, 'expressions').length === 0;
    }
    case 'UnaryExpression': {
      return Reflect.get(node, 'operator') === '-' && isNumericLiteral(childNode(node, 'argument'));
    }
    case 'TSAsExpression': {
      return isConstAssertion(node) && isLiteralConstant(childNode(node, 'expression'), true);
    }
    case 'ArrayExpression': {
      return isInsideConstAssertion && childNodes(node, 'elements').every(isLiteralElement);
    }
    case 'ObjectExpression': {
      return isInsideConstAssertion && childNodes(node, 'properties').every(isLiteralProperty);
    }
    default: {
      return false;
    }
  }
}

function withoutDefaultAndRest(pattern: Pattern | undefined): Pattern | undefined {
  switch (pattern?.type) {
    case 'RestElement': {
      return withoutDefaultAndRest(pattern.argument);
    }
    case 'AssignmentPattern': {
      return withoutDefaultAndRest(pattern.left);
    }
    default: {
      return pattern;
    }
  }
}

function patternOfProperty(property: ObjectPattern['properties'][number]): Pattern {
  return property.type === 'RestElement' ? property.argument : property.value;
}

function patternOfElement(element: ArrayPattern['elements'][number]): Pattern | undefined {
  return element ?? undefined;
}

function boundIdentifiers(candidate: Pattern | undefined): Node[] {
  const pattern = withoutDefaultAndRest(candidate);
  switch (pattern?.type) {
    case 'Identifier': {
      return [pattern];
    }
    case 'ObjectPattern': {
      return pattern.properties.map(patternOfProperty).flatMap(boundIdentifiers);
    }
    case 'ArrayPattern': {
      return pattern.elements.map(patternOfElement).flatMap(boundIdentifiers);
    }
    default: {
      return [];
    }
  }
}

function boundIdentifiersOfDeclarator(declarator: VariableDeclarator): Node[] {
  return boundIdentifiers(declarator.id);
}

function isExportedAsType(node: object): boolean {
  return Reflect.get(node, 'exportKind') === 'type';
}

function isNotExportedAsType(specifier: object): boolean {
  return !isExportedAsType(specifier);
}

function isInterfaceDeclaration(node: SyntaxNode): boolean {
  return node.type === 'TSInterfaceDeclaration';
}

function exportedName(specifier: object): string | undefined {
  const exported = childNode(specifier, 'exported');
  return exported?.type === 'Literal' ? stringProperty(exported, 'value') : nameOfIdentifier(exported);
}

function declarationEntryOfIdentifier(identifier: Node): ExportEntry {
  return { node: identifier, kind: 'declaration', name: nameOfIdentifier(identifier) };
}

function isDefinedEntry(entry: ExportEntry | undefined): entry is ExportEntry {
  return entry !== undefined;
}

interface ScanContext {
  moduleScope: Scope.Scope | undefined;
  isIndexFile: boolean;
  isDefaultStyle: boolean;
}

function isAllowedConstant(scan: ScanContext, declarator: VariableDeclarator, kind: string): boolean {
  return !scan.isIndexFile && kind === 'const' && declarator.id.type === 'Identifier' && isLiteralConstant(declarator.init ?? undefined, false);
}

function reportableDeclaratorFilter(scan: ScanContext, kind: string): (declarator: VariableDeclarator) => boolean {
  return (declarator) => !isAllowedConstant(scan, declarator, kind);
}

function definitionsOf(scan: ScanContext, local: string): Scope.Definition[] {
  return scan.moduleScope?.set.get(local)?.defs ?? [];
}

function isImportBinding(scan: ScanContext, local: string | undefined): boolean {
  return local !== undefined && definitionsOf(scan, local).some(isImportBindingDefinition);
}

function localEntry(scan: ScanContext, specifier: Node, local: string, name: string): ExportEntry | undefined {
  const definitions = definitionsOf(scan, local);
  const definitionTypes = definitions.map(definitionTypeOf);
  const isType = definitionTypes.length > 0 && definitionTypes.every(isTypeDefinitionKind);
  const isAllowedEnum = !scan.isIndexFile && definitionTypes.includes('TSEnumName');
  const [definition] = definitions;
  const isConstant = definition?.type === 'Variable' && isAllowedConstant(scan, definition.node, definition.parent.kind);
  return isType || isAllowedEnum || isConstant ? undefined : { node: specifier, kind: 'declaration', name };
}

function sourceEntry(scan: ScanContext, node: Node, name: string | undefined): ExportEntry {
  const isReexportedDefault = !scan.isDefaultStyle && name === 'default';
  return { node, kind: isReexportedDefault ? 'reexportedDefault' : 'reexport', name };
}

function specifierEntry(scan: ScanContext, statement: ExportNamedDeclaration, specifier: ExportSpecifier): ExportEntry | undefined {
  const name = exportedName(specifier);
  if (statement.source) {
    return sourceEntry(scan, specifier, name);
  }
  const local = nameOfIdentifier(childNode(specifier, 'local')) ?? name ?? '';
  if (isImportBinding(scan, local)) {
    return { node: specifier, kind: 'passthrough', name };
  }
  if (name === 'default') {
    return { node: specifier, kind: 'default', name };
  }
  return localEntry(scan, specifier, local, name ?? local);
}

function specifierEntryIn(scan: ScanContext, statement: ExportNamedDeclaration): (specifier: ExportSpecifier) => ExportEntry | undefined {
  return (specifier) => specifierEntry(scan, statement, specifier);
}

function specifierEntries(scan: ScanContext, statement: ExportNamedDeclaration): ExportEntry[] {
  return statement.specifiers.filter(isNotExportedAsType).map(specifierEntryIn(scan, statement)).filter(isDefinedEntry);
}

function declarationEntries(scan: ScanContext, statement: ExportNamedDeclaration): ExportEntry[] {
  const { declaration } = statement;
  if (!declaration) {
    return [];
  }
  const { type }: { type: string } = declaration;
  if (type === 'TSInterfaceDeclaration' || type === 'TSTypeAliasDeclaration') {
    return [];
  }
  if (type === 'TSEnumDeclaration' && !scan.isIndexFile) {
    return [];
  }
  if (declaration.type === 'VariableDeclaration') {
    return declaration.declarations
      .filter(reportableDeclaratorFilter(scan, declaration.kind))
      .flatMap(boundIdentifiersOfDeclarator)
      .map(declarationEntryOfIdentifier);
  }
  return [{ node: statement, kind: 'declaration', name: nameOfDeclaration(declaration) }];
}

function defaultEntry(scan: ScanContext, statement: Node): ExportEntry {
  const declaration = withoutWrappers(childNode(statement, 'declaration'), typeOnlyWrapperTypes);
  const isPassThrough = isImportBinding(scan, nameOfIdentifier(declaration));
  return { node: statement, kind: isPassThrough ? 'passthrough' : 'default', name: undefined };
}

function entriesOfStatement(scan: ScanContext, statement: Program['body'][number]): ExportEntry[] {
  const { type }: { type: string } = statement;
  if (type === 'TSExportAssignment') {
    return [{ node: statement, kind: 'exportAssignment', name: undefined }];
  }
  if (statement.type === 'ExportDefaultDeclaration' && !isInterfaceDeclaration(statement.declaration)) {
    return [defaultEntry(scan, statement)];
  }
  if (statement.type === 'ExportAllDeclaration') {
    return isExportedAsType(statement) ? [] : [sourceEntry(scan, statement, exportedName(statement))];
  }
  if (statement.type === 'ExportNamedDeclaration' && !isExportedAsType(statement)) {
    return [...specifierEntries(scan, statement), ...declarationEntries(scan, statement)];
  }
  return [];
}

function entriesOfStatementIn(scan: ScanContext): (statement: Program['body'][number]) => ExportEntry[] {
  return (statement) => entriesOfStatement(scan, statement);
}

function createEntries(program: Program, scan: ScanContext): ExportEntry[] {
  return program.body.flatMap(entriesOfStatementIn(scan));
}

function dedupeKeyOf(entry: ExportEntry): string | undefined {
  if (entry.kind === 'default') {
    return 'default';
  }
  return entry.kind === 'declaration' && entry.name !== undefined ? `declaration ${entry.name}` : undefined;
}

function isFirstOccurrence(seen: Set<string>, entry: ExportEntry): boolean {
  const key = dedupeKeyOf(entry);
  if (key === undefined) {
    return true;
  }
  const isRepeat = seen.has(key);
  seen.add(key);
  return !isRepeat;
}

function firstOccurrencesIn(seen: Set<string>): (entry: ExportEntry) => boolean {
  return (entry) => isFirstOccurrence(seen, entry);
}

function uniqueByName(entries: ExportEntry[]): ExportEntry[] {
  return entries.filter(firstOccurrencesIn(new Set<string>()));
}

interface FileKind {
  fileName: string;
  isIndexFile: boolean;
  isConfigFile: boolean;
  isDefaultStyle: boolean;
}

function isKeeper(entry: ExportEntry, { fileName, isConfigFile, isDefaultStyle }: FileKind): boolean {
  const isDefaultKeeper = (isConfigFile || isDefaultStyle) && entry.kind === 'default';
  const isNamedKeeper =
    !isConfigFile && !isDefaultStyle && entry.kind === 'declaration' && entry.name !== undefined && lettersOf(entry.name) === lettersOf(fileName);
  return isDefaultKeeper || isNamedKeeper;
}

function keeperFilter(fileKind: FileKind): (entry: ExportEntry) => boolean {
  return (entry) => isKeeper(entry, fileKind);
}

function excludingEntry(excluded: ExportEntry | undefined): (entry: ExportEntry) => boolean {
  return (entry) => entry !== excluded;
}

function isNotReexport(entry: ExportEntry): boolean {
  return entry.kind !== 'reexport';
}

function entriesToReport(entries: ExportEntry[], fileKind: FileKind): ExportEntry[] {
  if (fileKind.isIndexFile) {
    return entries.filter(isNotReexport);
  }
  const keeper = entries.find(keeperFilter(fileKind));
  return entries.filter(excludingEntry(keeper));
}

function isDefaultStyleOption(option: unknown): boolean {
  return typeof option === 'object' && option !== null && 'style' in option && option.style === 'default';
}

function isModuleScope(scope: Scope.Scope): boolean {
  return scope.type === 'module';
}

export const singleExport: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    schema: [
      {
        type: 'object',
        properties: { style: { enum: ['named', 'default'] } },
        additionalProperties: false,
      },
    ],
    defaultOptions: [{ style: 'named' }],
    messages: { namedStyle: namedStyleMessage, defaultStyle: defaultStyleMessage },
  },
  create(context) {
    const { filename, sourceCode, options } = context;
    const isDefaultStyle = isDefaultStyleOption(options.at(0));
    const isConfigFile = configFileNamePattern.test(filename);
    const messageId = isDefaultStyle || isConfigFile ? 'defaultStyle' : 'namedStyle';
    const isCheckedFile = !virtualFileNamePattern.test(filename) && !declarationFileNamePattern.test(filename);
    const fileName = baseNameWithoutExtension(filename);

    function reportEntry(entry: ExportEntry): void {
      context.report({ node: entry.node, messageId });
    }

    return {
      Program(program) {
        if (!isCheckedFile) {
          return;
        }
        const fileKind: FileKind = {
          fileName,
          isIndexFile: fileName === 'index',
          isConfigFile,
          isDefaultStyle,
        };
        const moduleScope = sourceCode.getScope(program).childScopes.find(isModuleScope);
        const scan: ScanContext = { moduleScope, isIndexFile: fileKind.isIndexFile, isDefaultStyle };
        const entries = uniqueByName(createEntries(program, scan));
        entriesToReport(entries, fileKind).forEach(reportEntry);
      },
    };
  },
};
