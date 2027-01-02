import type { MemberExpression } from 'estree';
import { staticKeyNameOf } from './static-key-name-of.ts';

export function propertyNameOf({ computed, property }: Readonly<MemberExpression>): string | undefined {
  return staticKeyNameOf({ key: property, computed });
}
