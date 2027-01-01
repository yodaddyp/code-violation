interface User {
  id: string;
  name: string;
}

declare const users: User[];
declare const selectedIds: Set<string>;
declare const prices: number[];
declare function isActive(user: User): boolean;
declare function toName(user: User): string;
declare function whereNotIn(ids: Set<string>): (user: User) => boolean;
declare function byName(left: User, right: User): number;
declare const promise: Promise<number>;
declare function map(callback: (user: User) => string): string[];
declare function named(total: number, price: number): number;
declare const store: { reduce(reducer: typeof named, fallback: () => number): number };
declare function sumPrices(total: number, price: number): number;
declare const entries: { code: string; label: string }[];
declare function toLabel(entry: { label: string }): string;
declare function roleOf(user: User): string;
declare const Object: { groupBy<T, K extends PropertyKey>(items: readonly T[], keyOf: (item: T) => K): Partial<Record<K, T[]>> };
declare const Option: { map<T, U>(callback: (value: T) => U): (value: T) => U };
declare const lodash: { filter<T>(items: readonly T[], predicate: (item: T) => boolean): T[] };
type Mapper = (user: User) => string;
declare const Map: { groupBy<T, K>(items: readonly T[], keyOf: (item: T) => K): Map<K, T[]> };

export const activeNames = users.filter(isActive).map(toName);
export const freeUsers = users.filter(whereNotIn(selectedIds));
export const ids = users.map((user) => user.id);
export const names = users.map(({ name }) => name);
export const chainedIds = users.map((user) => user?.id);
export const sorted = users.toSorted(byName);
export const total = prices.reduce(sumPrices, 0);
export const renamedIds = users.map(({ id: userId }) => userId);
export const next = promise.then((value) => value + 1);
export const computedAccess = users['map']((user) => user.name.trim());
export const bareCall = map((user) => user.name.trim());
export const secondArgument = store.reduce(named, () => 0);
export const arrayFromNamed = Array.from(entries, toLabel);
export const arrayFromPluck = Array.from(entries, (entry) => entry.label);
export const groupedByName = Object.groupBy(users, roleOf);
export const mappedGroups = Map.groupBy(users, (user) => user.id);
export const trimmed = Option.map((value: string) => value.trim());
export const lodashFiltered = lodash.filter(users, (user) => user.name !== '');
export const wrappedPluck = users.map(((user) => user.id) as Mapper);
export const nonNullPluck = users.map((user) => user.id!);
export const assertedPluck = users.map((user) => user.id as string);
