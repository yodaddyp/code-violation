interface User {
  id: string;
  active: boolean;
}

interface Child {
  key: string;
}

declare const React: { Children: { map<T, R>(children: T | readonly T[], render: (child: T) => R): R[] } };
declare const _: { filter<T>(items: readonly T[], predicate: (item: T) => boolean): T[] };
declare const Option: { map<T, U>(callback: (value: T) => U): (value: T) => U };
declare const children: Child[];
declare const users: User[];
declare function renderChild(child: Child): string;
declare function isActive(user: User): boolean;
declare function trimmed(value: string): string;

export const rendered = React.Children.map(children, renderChild);
export const activeUsers = _.filter(users, isActive);
export const trimmer = Option.map(trimmed);
