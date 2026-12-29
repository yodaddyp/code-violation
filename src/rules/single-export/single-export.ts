import path from 'node:path';
import type { Rule, Scope } from 'eslint';
import type { ExportNamedDeclaration, ExportSpecifier, Node, Pattern, Program, VariableDeclarator } from 'estree';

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

function childNodes(node: object, key: string): (SyntaxNode | undefined)[] {
  const value: unknown = Reflect.get(node, key);
  return Array.isArray(value) ? value.map((item: unknown) => (isSyntaxNode(item) ? item : undefined)) : [];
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

function withoutSatisfies(node: SyntaxNode | undefined): SyntaxNode | undefined {
  return node?.type === 'TSSatisfiesExpression' ? withoutSatisfies(childNode(node, 'expression')) : node;
}

const typeOnlyWrapperTypes = new Set(['TSSatisfiesExpression', 'TSAsExpression', 'TSNonNullExpression']);

function withoutTypeOnlyWrappers(node: SyntaxNode | undefined): SyntaxNode | undefined {
  return node !== undefined && typeOnlyWrapperTypes.has(node.type)
    ? withoutTypeOnlyWrappers(childNode(node, 'expression'))
    : node;
}

function isLiteralConstant(candidate: SyntaxNode | undefined, isInsideConstAssertion: boolean): boolean {
  const node = withoutSatisfies(candidate);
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
      return isInsideConstAssertion && childNodes(node, 'elements').every((element) => isLiteralConstant(element, true));
    }
    case 'ObjectExpression': {
      return isInsideConstAssertion && childNodes(node, 'properties').every((property) => isLiteralProperty(property));
    }
    default: {
      return false;
    }
  }
}

function patternInsideDefaultOrRest(pattern: Pattern | undefined): Pattern | undefined {
  switch (pattern?.type) {
    case 'RestElement': {
      return pattern.argument;
    }
    case 'AssignmentPattern': {
      return pattern.left;
    }
    default: {
      return undefined;
    }
  }
}

function withoutDefaultAndRest(pattern: Pattern | undefined): Pattern | undefined {
  const inner = patternInsideDefaultOrRest(pattern);
  return inner === undefined ? pattern : withoutDefaultAndRest(inner);
}

function boundIdentifiers(candidate: Pattern | undefined): Node[] {
  const pattern = withoutDefaultAndRest(candidate);
  switch (pattern?.type) {
    case 'Identifier': {
      return [pattern];
    }
    case 'ObjectPattern': {
      return pattern.properties.flatMap((property) =>
        boundIdentifiers(property.type === 'RestElement' ? property.argument : property.value),
      );
    }
    case 'ArrayPattern': {
      return pattern.elements.flatMap((element) => boundIdentifiers(element ?? undefined));
    }
    default: {
      return [];
    }
  }
}

function isExportedAsType(node: object): boolean {
  return Reflect.get(node, 'exportKind') === 'type';
}

function isInterfaceDeclaration(node: SyntaxNode): boolean {
  return node.type === 'TSInterfaceDeclaration';
}

function exportedName(specifier: object): string | undefined {
  const exported = childNode(specifier, 'exported');
  return exported?.type === 'Literal' ? stringProperty(exported, 'value') : nameOfIdentifier(exported);
}

function createEntries(program: Program, moduleScope: Scope.Scope | undefined, isIndexFile: boolean, isDefaultStyle: boolean): ExportEntry[] {
  function isAllowedConstant(declarator: VariableDeclarator, kind: string): boolean {
    return !isIndexFile && kind === 'const' && declarator.id.type === 'Identifier' && isLiteralConstant(declarator.init ?? undefined, false);
  }

  function definitionsOf(local: string): Scope.Definition[] {
    return moduleScope?.set.get(local)?.defs ?? [];
  }

  function isImportBinding(local: string | undefined): boolean {
    return local !== undefined && definitionsOf(local).some((definition) => definitionTypeOf(definition) === 'ImportBinding');
  }

  function localEntry(specifier: Node, local: string, name: string): ExportEntry | undefined {
    const definitions = definitionsOf(local);
    const definitionTypes = definitions.map((definition) => definitionTypeOf(definition));
    const isType = definitionTypes.length > 0 && definitionTypes.every((type) => type === 'Type');
    const isAllowedEnum = !isIndexFile && definitionTypes.includes('TSEnumName');
    const [definition] = definitions;
    const isConstant = definition?.type === 'Variable' && isAllowedConstant(definition.node, definition.parent.kind);
    return isType || isAllowedEnum || isConstant ? undefined : { node: specifier, kind: 'declaration', name };
  }

  function sourceEntry(node: Node, name: string | undefined): ExportEntry {
    const isReexportedDefault = !isDefaultStyle && name === 'default';
    return { node, kind: isReexportedDefault ? 'reexportedDefault' : 'reexport', name };
  }

  function specifierEntry(statement: ExportNamedDeclaration, specifier: ExportSpecifier): ExportEntry | undefined {
    const name = exportedName(specifier);
    if (statement.source) {
      return sourceEntry(specifier, name);
    }
    const local = nameOfIdentifier(childNode(specifier, 'local')) ?? name ?? '';
    if (isImportBinding(local)) {
      return { node: specifier, kind: 'passthrough', name };
    }
    if (name === 'default') {
      return { node: specifier, kind: 'default', name };
    }
    return localEntry(specifier, local, name ?? local);
  }

  function specifierEntries(statement: ExportNamedDeclaration): ExportEntry[] {
    return statement.specifiers
      .filter((specifier) => !isExportedAsType(specifier))
      .map((specifier) => specifierEntry(statement, specifier))
      .filter((entry) => entry !== undefined);
  }

  function declarationEntries(statement: ExportNamedDeclaration): ExportEntry[] {
    const { declaration } = statement;
    if (!declaration) {
      return [];
    }
    const { type }: { type: string } = declaration;
    if (type === 'TSInterfaceDeclaration' || type === 'TSTypeAliasDeclaration') {
      return [];
    }
    if (type === 'TSEnumDeclaration' && !isIndexFile) {
      return [];
    }
    if (declaration.type === 'VariableDeclaration') {
      return declaration.declarations
        .filter((declarator) => !isAllowedConstant(declarator, declaration.kind))
        .flatMap((declarator) => boundIdentifiers(declarator.id))
        .map((identifier) => ({ node: identifier, kind: 'declaration', name: nameOfIdentifier(identifier) }));
    }
    return [{ node: statement, kind: 'declaration', name: nameOfDeclaration(declaration) }];
  }

  function defaultEntry(statement: Node): ExportEntry {
    const declaration = withoutTypeOnlyWrappers(childNode(statement, 'declaration'));
    const isPassThrough = isImportBinding(nameOfIdentifier(declaration));
    return { node: statement, kind: isPassThrough ? 'passthrough' : 'default', name: undefined };
  }

  return program.body.flatMap((statement): ExportEntry[] => {
    const { type }: { type: string } = statement;
    if (type === 'TSExportAssignment') {
      return [{ node: statement, kind: 'exportAssignment', name: undefined }];
    }
    if (statement.type === 'ExportDefaultDeclaration' && !isInterfaceDeclaration(statement.declaration)) {
      return [defaultEntry(statement)];
    }
    if (statement.type === 'ExportAllDeclaration') {
      return isExportedAsType(statement) ? [] : [sourceEntry(statement, exportedName(statement))];
    }
    if (statement.type === 'ExportNamedDeclaration' && !isExportedAsType(statement)) {
      return [...specifierEntries(statement), ...declarationEntries(statement)];
    }
    return [];
  });
}

function dedupeKeyOf(entry: ExportEntry): string | undefined {
  if (entry.kind === 'default') {
    return 'default';
  }
  return entry.kind === 'declaration' && entry.name !== undefined ? `declaration ${entry.name}` : undefined;
}

function uniqueByName(entries: ExportEntry[]): ExportEntry[] {
  const seen = new Set<string>();
  return entries.filter((entry) => {
    const key = dedupeKeyOf(entry);
    if (key === undefined) {
      return true;
    }
    const isRepeat = seen.has(key);
    seen.add(key);
    return !isRepeat;
  });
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

function entriesToReport(entries: ExportEntry[], fileKind: FileKind): ExportEntry[] {
  if (fileKind.isIndexFile) {
    return entries.filter((entry) => entry.kind !== 'reexport');
  }
  const keeper = entries.find((entry) => isKeeper(entry, fileKind));
  return entries.filter((entry) => entry !== keeper);
}

function isDefaultStyleOption(option: unknown): boolean {
  return typeof option === 'object' && option !== null && 'style' in option && option.style === 'default';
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
        const moduleScope = sourceCode.getScope(program).childScopes.find((scope) => scope.type === 'module');
        const entries = uniqueByName(createEntries(program, moduleScope, fileKind.isIndexFile, isDefaultStyle));
        entriesToReport(entries, fileKind).forEach((entry) => {
          context.report({ node: entry.node, messageId });
        });
      },
    };
  },
};
