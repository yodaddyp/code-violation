interface User {
  name: string;
}

declare const counts: Map<string, number>;
declare const selectedUsers: Set<User>;

export const newMapForEach = new Map<string, number>().forEach((count, name) => console.log(name, count));
export const mapForEach = counts.forEach((count, name) => console.log(name, count));
export const newSetForEach = new Set<User>().forEach((user) => user.name.trim());
export const setForEach = selectedUsers.forEach((user) => user.name.trim());
