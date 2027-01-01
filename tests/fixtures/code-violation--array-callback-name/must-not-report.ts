interface User {
  id: string;
  name: string;
  role: string;
  active: boolean;
}

declare const users: User[];
declare const lineItems: { price: number }[];
declare const comparators: { byName(left: User, right: User): number; whereActive(user: User): boolean; toLabel(user: User): string };
declare function byName(left: User, right: User): number;
declare function byField(field: keyof User): (left: User, right: User) => number;
declare function byRole(user: User): string;
declare function whereActive(user: User): boolean;
declare function whereStatus(status: string): (user: User) => boolean;
declare function whereId(id: string): (user: User) => boolean;
declare function toName(user: User): string;
declare function toLabelFor(field: keyof User): (user: User) => string;
declare function intoTotal(sum: number, item: { price: number }): number;
declare function intoLookupById(lookup: Record<string, User>, user: User): Record<string, User>;
declare function toItems(user: User): string[];
declare const userId: string;
declare const Object: { groupBy<T, K extends PropertyKey>(items: readonly T[], keyOf: (item: T) => K): Partial<Record<K, T[]>> };
declare const Map: { groupBy<T, K>(items: readonly T[], keyOf: (item: T) => K): Map<K, T[]> };

export const sortedByName = users.toSorted(byName);
export const sortedByMember = users.toSorted(comparators.byName);
export const sortedByFactory = users.toSorted(byField('name'));
export const sortedInPlace = users.sort(byName);
export const groupedByRole = Object.groupBy(users, byRole);
export const groupedByMap = Map.groupBy(users, byRole);
export const activeUsers = users.filter(whereActive);
export const activeByStatus = users.filter(whereStatus('active'));
export const activeByMember = users.filter(comparators.whereActive);
export const found = users.find(whereId(userId));
export const foundIndex = users.findIndex(whereActive);
export const hasActive = users.some(whereActive);
export const allActive = users.every(whereActive);
export const names = users.map(toName);
export const namesByMember = users.map(comparators.toLabel);
export const labels = users.map(toLabelFor('name'));
export const flatItems = users.flatMap(toItems);
export const arrayFromIdentifier = Array.from(users, toName);
export const arrayFromFactory = Array.from(users, toLabelFor('role'));
export const copied = Array.from(users);
export const sum = lineItems.reduce(intoTotal, 0);
export const lookup = users.reduce(intoLookupById, {});
export const reversedSum = lineItems.reduceRight(intoTotal, 0);
