import type { Expression, PrivateIdentifier, TemplateLiteral } from 'estree';

type PropertyKey = Expression | PrivateIdentifier;

interface KeyOfProperty {
  key: PropertyKey;
  computed: boolean;
}

function staticTextOf(template: Readonly<TemplateLiteral>): string | undefined {
  return template.expressions.length === 0 ? (template.quasis[0]?.value.cooked ?? undefined) : undefined;
}

function stringKeyOf(key: Readonly<PropertyKey>): string | undefined {
  if (key.type === 'TemplateLiteral') {
    return staticTextOf(key);
  }
  return key.type === 'Literal' && typeof key.value === 'string' ? key.value : undefined;
}

export function staticKeyNameOf({ key, computed }: Readonly<KeyOfProperty>): string | undefined {
  return !computed && key.type === 'Identifier' ? key.name : stringKeyOf(key);
}
