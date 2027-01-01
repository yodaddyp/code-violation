interface User {
  id: string;
  active: boolean;
}

declare const users: User[];
declare const comparators: Record<string, (left: User, right: User) => number>;
declare const key: string;
declare const isFlagged: boolean;
declare function whereActive(user: User): boolean;
declare function whereInactive(user: User): boolean;

export const inlineFilter = users.filter((user) => user.active);
export const conditionalFilter = users.filter(isFlagged ? whereActive : whereInactive);
export const computedSort = users.toSorted(comparators[key]);
