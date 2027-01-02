import type { CallExpression, MemberExpression, Node } from 'estree';
import type { ArrayReceiverCheck } from './array-receiver-check-of.ts';
import { propertyNameOf } from './property-name-of.ts';

export type ArrayCallbackRole = 'by' | 'where' | 'to' | 'into' | 'none';

export interface ArrayCallbackCall {
  readonly callback: Node;
  readonly role: ArrayCallbackRole;
  readonly isKeyFunction: boolean;
}

interface CallbackSite {
  readonly role: ArrayCallbackRole;
  readonly argumentIndex: number;
  readonly isKeyFunction: boolean;
}

interface MethodReference {
  readonly receiver: Node;
  readonly methodName: string;
}

const firstArgumentIndex = 0;
const secondArgumentIndex = 1;

function instanceSite(role: ArrayCallbackRole): CallbackSite {
  return { role, argumentIndex: firstArgumentIndex, isKeyFunction: false };
}

function staticSite(role: ArrayCallbackRole): CallbackSite {
  return { role, argumentIndex: secondArgumentIndex, isKeyFunction: false };
}

function staticKeyFunctionSite(): CallbackSite {
  return { role: 'by', argumentIndex: secondArgumentIndex, isKeyFunction: true };
}

const instanceMethodSites: ReadonlyMap<string, CallbackSite> = new Map([
  ['sort', instanceSite('by')],
  ['toSorted', instanceSite('by')],
  ['filter', instanceSite('where')],
  ['find', instanceSite('where')],
  ['findIndex', instanceSite('where')],
  ['findLast', instanceSite('where')],
  ['findLastIndex', instanceSite('where')],
  ['some', instanceSite('where')],
  ['every', instanceSite('where')],
  ['map', instanceSite('to')],
  ['flatMap', instanceSite('to')],
  ['reduce', instanceSite('into')],
  ['reduceRight', instanceSite('into')],
  ['forEach', instanceSite('none')],
]);

const staticMethodSites: ReadonlyMap<string, CallbackSite> = new Map([
  ['Object.groupBy', staticKeyFunctionSite()],
  ['Map.groupBy', staticKeyFunctionSite()],
  ['Array.from', staticSite('to')],
]);

function memberMethodReferenceOf(member: Readonly<MemberExpression>): MethodReference | undefined {
  const methodName = propertyNameOf(member);
  return methodName === undefined ? undefined : { receiver: member.object, methodName };
}

function methodReferenceOf(callee: Readonly<Node>): MethodReference | undefined {
  return callee.type === 'MemberExpression' ? memberMethodReferenceOf(callee) : undefined;
}

function staticCallbackSiteOf({ receiver, methodName }: MethodReference): CallbackSite | undefined {
  return receiver.type === 'Identifier' ? staticMethodSites.get(`${receiver.name}.${methodName}`) : undefined;
}

function instanceCallbackSiteOf({ receiver, methodName }: MethodReference, isArrayReceiver: ArrayReceiverCheck): CallbackSite | undefined {
  const isArrayMethodCall = instanceMethodSites.has(methodName) && isArrayReceiver(receiver);
  return isArrayMethodCall ? instanceMethodSites.get(methodName) : undefined;
}

function callbackSiteOf(callee: Readonly<Node>, isArrayReceiver: ArrayReceiverCheck): CallbackSite | undefined {
  const method = methodReferenceOf(callee);
  return method && (staticCallbackSiteOf(method) ?? instanceCallbackSiteOf(method, isArrayReceiver));
}

function callbackAt(call: Readonly<CallExpression>, { role, argumentIndex, isKeyFunction }: CallbackSite): ArrayCallbackCall | undefined {
  const argument = call.arguments.at(argumentIndex);
  return argument && { callback: argument, role, isKeyFunction };
}

export function arrayCallbackCall(call: Readonly<CallExpression>, isArrayReceiver: ArrayReceiverCheck): ArrayCallbackCall | undefined {
  const site = callbackSiteOf(call.callee, isArrayReceiver);
  return site && callbackAt(call, site);
}
