import type { CallExpression, Node } from 'estree';
import type { ArrayReceiverCheck } from './array-receiver-check-of.ts';
import { propertyNameOf } from './property-name-of.ts';

export type ArrayCallbackRole = 'by' | 'where' | 'to' | 'into' | 'none';

export interface ArrayCallbackCall {
  readonly callback: Node;
  readonly role: ArrayCallbackRole;
}

interface CallbackSite {
  readonly role: ArrayCallbackRole;
  readonly argumentIndex: number;
}

const instanceMethodRoles: ReadonlyMap<string, ArrayCallbackRole> = new Map([
  ['sort', 'by'],
  ['toSorted', 'by'],
  ['filter', 'where'],
  ['find', 'where'],
  ['findIndex', 'where'],
  ['findLast', 'where'],
  ['findLastIndex', 'where'],
  ['some', 'where'],
  ['every', 'where'],
  ['map', 'to'],
  ['flatMap', 'to'],
  ['reduce', 'into'],
  ['reduceRight', 'into'],
  ['forEach', 'none'],
]);

const staticMethodRoles: ReadonlyMap<string, ArrayCallbackRole> = new Map([
  ['Object.groupBy', 'by'],
  ['Map.groupBy', 'by'],
  ['Array.from', 'to'],
]);

const firstArgumentIndex = 0;
const secondArgumentIndex = 1;

function staticCallbackSiteOf(objectName: string, methodName: string): CallbackSite | undefined {
  const role = staticMethodRoles.get(`${objectName}.${methodName}`);
  return role === undefined ? undefined : { role, argumentIndex: secondArgumentIndex };
}

function callbackSiteOf(callee: Readonly<Node>, isArrayReceiver: ArrayReceiverCheck): CallbackSite | undefined {
  if (callee.type !== 'MemberExpression') {
    return undefined;
  }
  const methodName = propertyNameOf(callee);
  if (methodName === undefined) {
    return undefined;
  }
  const staticSite = callee.object.type === 'Identifier' ? staticCallbackSiteOf(callee.object.name, methodName) : undefined;
  if (staticSite !== undefined) {
    return staticSite;
  }
  const role = instanceMethodRoles.get(methodName);
  return role === undefined || !isArrayReceiver(callee.object) ? undefined : { role, argumentIndex: firstArgumentIndex };
}

export function arrayCallbackCall(call: Readonly<CallExpression>, isArrayReceiver: ArrayReceiverCheck): ArrayCallbackCall | undefined {
  const site = callbackSiteOf(call.callee, isArrayReceiver);
  const callback = site === undefined ? undefined : call.arguments.at(site.argumentIndex);
  return site === undefined || callback === undefined ? undefined : { callback, role: site.role };
}
