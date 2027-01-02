interface User {
  id: string;
  name: string;
}

declare const readonlyUsers: readonly User[];
declare const pair: [User, User];
declare const usersOrPair: User[] | readonly [User];
declare const maybeUsers: User[] | undefined;
declare function userName(user: User): string;

export const fromReadonly = readonlyUsers.map(userName);
export const fromTuple = pair.map(userName);
export const fromUnion = usersOrPair.map(userName);

export function fromGeneric<Users extends readonly User[]>(users: Users): string[] {
  return users.map(userName);
}
export const fromOptional = maybeUsers?.map(userName);
