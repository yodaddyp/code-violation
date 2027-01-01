import type { MemberExpression } from 'estree';

export function propertyNameOf(member: Readonly<MemberExpression>): string | undefined {
  return !member.computed && member.property.type === 'Identifier' ? member.property.name : undefined;
}
