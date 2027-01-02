import type { MemberExpression, TemplateLiteral } from 'estree';

function staticTextOf(template: Readonly<TemplateLiteral>): string | undefined {
  return template.expressions.length === 0 ? (template.quasis[0]?.value.cooked ?? undefined) : undefined;
}

function stringKeyOf(key: Readonly<MemberExpression['property']>): string | undefined {
  if (key.type === 'TemplateLiteral') {
    return staticTextOf(key);
  }
  return key.type === 'Literal' && typeof key.value === 'string' ? key.value : undefined;
}

export function propertyNameOf({ computed, property }: Readonly<MemberExpression>): string | undefined {
  if (computed) {
    return stringKeyOf(property);
  }
  return property.type === 'Identifier' ? property.name : undefined;
}
