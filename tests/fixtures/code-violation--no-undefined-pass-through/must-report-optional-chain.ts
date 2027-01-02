interface User {
  readonly name: string;
  greet(): string;
}

interface Account {
  readonly user: User | undefined;
}

declare const user: User | undefined;
declare const account: Account;

export const displayName = user !== undefined ? user.name : undefined;
export const greeting = user === undefined ? undefined : user.greet();
export const accountName = account.user === undefined ? undefined : account.user.name;
