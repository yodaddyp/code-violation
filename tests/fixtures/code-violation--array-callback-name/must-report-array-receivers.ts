interface User {
  id: string;
  name: string;
}

declare const readonlyUsers: readonly User[];
declare const pair: [User, User];
declare const usersOrPair: User[] | readonly [User];
declare function userName(user: User): string;

export const fromReadonly = readonlyUsers.map(userName);
export const fromTuple = pair.map(userName);
export const fromUnion = usersOrPair.map(userName);

export function fromGeneric<Users extends readonly User[]>(users: Users): string[] {
  return users.map(userName);
}
