interface User {
  id: string;
  name: string;
  active: boolean;
}

declare const users: User[];
declare const statuses: { active(user: User): boolean };
declare function isActive(user: User): boolean;
declare function userById(id: string): (user: User) => boolean;
declare function statusIs(status: string): (user: User) => boolean;
declare function isAdmin(user: User): boolean;
declare function lastActive(user: User): boolean;
declare function positive(value: number): boolean;

export const activeUsers = users.filter(isActive);
export const activeByMember = users.filter(statuses.active);
export const activeByFactory = users.filter(statusIs('active'));
export const found = users.find(userById('1'));
export const foundIndex = users.findIndex(userById('1'));
export const foundLast = users.findLast(lastActive);
export const foundLastIndex = users.findLastIndex(lastActive);
export const hasAdmin = users.some(isAdmin);
export const allPositive = [1, 2].every(positive);
