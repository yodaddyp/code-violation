interface User {
  id: string;
  name: string;
  active: boolean;
}

declare const users: User[];
declare const statuses: { active(user: User): boolean };
declare const rules: { active(user: User): boolean };
declare function activeUser(user: User): boolean;
declare function userById(id: string): (user: User) => boolean;
declare function statusIs(status: string): (user: User) => boolean;
declare function adminUser(user: User): boolean;
declare function lastActive(user: User): boolean;
declare function positive(value: number): boolean;
declare function isStatus(status: string): (user: User) => boolean;

export const activeUsers = users.filter(activeUser);
export const activeByMember = users.filter(statuses.active);
export const activeByFactory = users.filter(statusIs('active'));
export const found = users.find(userById('1'));
export const foundIndex = users.findIndex(userById('1'));
export const foundLast = users.findLast(lastActive);
export const foundLastIndex = users.findLastIndex(lastActive);
export const hasAdmin = users.some(adminUser);
export const allPositive = [1, 2].every(positive);
export const wrappedInAssertion = users.filter(activeUser as (user: User) => boolean);
export const wrappedInNonNull = users.filter(activeUser!);
export const wrappedInSatisfies = users.filter(activeUser satisfies (user: User) => boolean);
export const boundPredicate = users.filter(activeUser.bind(null));
export const factoryWithBooleanPrefix = users.filter(isStatus('active'));
export const optionalMember = users.filter(rules?.active);
export const wrappedFactoryCallee = users.filter(statusIs!('active'));
