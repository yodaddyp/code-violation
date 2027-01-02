import type { MemberExpression } from 'estree';

function stringKeyOf(key: Readonly<MemberExpression['property']>): string | undefined {
  return key.type === 'Literal' && typeof key.value === 'string' ? key.value : undefined;
}

export function propertyNameOf({ computed, property }: Readonly<MemberExpression>): string | undefined {
  if (computed) {
    return stringKeyOf(property);
  }
  return property.type === 'Identifier' ? property.name : undefined;
}
