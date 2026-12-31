interface User {
  id: string;
  name: string;
}

declare const users: User[];
declare const selectedIds: Set<string>;
declare const prices: number[];
declare function isActive(user: User): boolean;
declare function toName(user: User): string;
declare function isNotIn(ids: Set<string>): (user: User) => boolean;
declare function byName(left: User, right: User): number;
declare function sumPrices(total: number, price: number): number;

export const activeNames = users.filter(isActive).map(toName);
export const freeUsers = users.filter(isNotIn(selectedIds));
export const ids = users.map((user) => user.id);
export const names = users.map(({ name }) => name);
export const chainedIds = users.map((user) => user?.id);
export const sorted = users.toSorted(byName);
export const total = prices.reduce(sumPrices, 0);
