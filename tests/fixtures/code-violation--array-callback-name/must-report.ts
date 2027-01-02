interface User {
  id: string;
  name: string;
  role: string;
}

declare const users: User[];
declare const comparators: { name(left: User, right: User): number };
declare const roleKeys: { role(user: User): string };
declare function compareName(left: User, right: User): number;
declare function orderOf(field: keyof User): (left: User, right: User) => number;
declare function roleOf(user: User): string;
declare const Object: { groupBy<T, K extends PropertyKey>(items: readonly T[], keyOf: (item: T) => K): Partial<Record<K, T[]>> };
declare const Map: { groupBy<T, K>(items: readonly T[], keyOf: (item: T) => K): Map<K, T[]> };

export const sortedByIdentifier = users.toSorted(compareName);
export const sortedByMember = users.toSorted(comparators.name);
export const sortedByFactory = users.toSorted(orderOf('name'));
export const sortedInPlace = users.sort(compareName);
export const groupedByIdentifier = Object.groupBy(users, roleOf);
export const groupedByMember = Map.groupBy(users, roleKeys.role);
export const sortedByStringKey = users.toSorted(comparators['name']);
export const sortedByTemplateKey = users.toSorted(comparators[`name`]);
