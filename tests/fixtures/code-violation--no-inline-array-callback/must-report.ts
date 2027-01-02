interface User {
  id: string;
  name: string;
  score: number;
  address: { city: string };
}

declare const users: User[];
declare const entries: { code: string; label: string }[];
declare const prices: number[];
declare const values: number[];
declare const scores: number[];
declare const groups: { items: number[] }[];
declare const Object: { groupBy<T, K extends PropertyKey>(items: readonly T[], keyOf: (item: T) => K): Partial<Record<K, T[]>> };
declare const Map: { groupBy<T, K>(items: readonly T[], keyOf: (item: T) => K): Map<K, T[]> };
declare const targetId: string;
declare const maybeUsers: User[] | undefined;
declare const key: keyof User;
declare const other: { id: string };
type Mapper = (user: User) => string;
declare const useTrim: boolean;
declare const formatSettings: object;
declare const custom: ((user: User) => string) | undefined;
declare function toName(user: User): string;

export const labels = users.map((user) => user.name.trim());
export const hasLabel = labels.some(function hasLabel(label) {
  return label !== '';
});
export const tuples = entries.map((entry) => [entry.code, entry.label]);
export const total = prices.reduce((sum, price) => sum + price, 0);
export const sorted = values.toSorted((left, right) => left - right);
export const city = users.map((user) => user.address.city);
export const names = users.map(({ id, name }) => id);
export const blockNames = users.map((user) => {
  return user.name;
});
export const found = users.find((user) => user.id === targetId);
export const ranked = scores.sort((left, right) => right - left);
export const flat = groups.flatMap((group) => group.items.slice());
export const everyPositive = values.every((value) => value > 0);
export const logged = values.forEach((value) => console.log(value));
export const kept = users.filter((user) => user.id !== targetId);
export const foundIndex = users.findIndex((user) => user.id === targetId);
export const foundLast = users.findLast((user) => user.id === targetId);
export const foundLastIndex = users.findLastIndex((user) => user.id === targetId);
export const reducedRight = prices.reduceRight((sum, price) => sum + price, 0);
export const defaulted = users.map(({ id = '' }) => id);
export const computed = users.map((user) => user[key]);
export const otherId = users.map((user) => other.id);
export const pluckExpression = users.map(function (user) {
  return user.id;
});
export const arrayFromBody = Array.from(entries, (entry) => entry.label.trim());
export const groupedByInline = Object.groupBy(users, (user) => user.address.city.toUpperCase());
export const mappedGroupsInline = Map.groupBy(users, (user) => user.name.trim());
export const optionalIds = maybeUsers?.map((user) => user.name.trim());
export const wrappedInline = users.map(((user) => user.name.trim()) as Mapper);
export const nonNullInline = users.filter(((user) => user.id !== targetId)!);
export const branchInline = users.map(useTrim ? (user) => user.name.trim() : toName);
export const fallbackInline = users.map(custom ?? ((user) => user.name.trim()));
export const stringKeyAccess = users['map']((user) => user.name.trim());
export const fallbackOrInline = users.map(custom || ((user) => user.name.trim()));
export const templateKeyAccess = users[`map`]((user) => user.name.trim());
export const namedUsers = users.filter((user) => user.name);
export const someNamed = users.some(({ name }) => name);
export const scoreOrder = users.toSorted((user) => user.score);
export const computedDestructure = users.map(({ [key]: value }) => value);
export const restDestructure = users.map(({ ...rest }) => rest);
export const andInline = users.map(formatSettings && ((user) => user.name.trim()));
