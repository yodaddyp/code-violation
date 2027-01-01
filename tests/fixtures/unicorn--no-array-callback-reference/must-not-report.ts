interface User {
  name: string;
}

declare const users: User[];
declare function isActive(user: User): boolean;
declare function toName(user: User): string;

export const activeNames = users.filter(isActive).map(toName);
