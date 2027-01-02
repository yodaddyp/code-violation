interface User {
  readonly name: string;
}

declare const user: User | undefined;
declare function formatName(user: User): string;

export const formattedName = user === undefined ? undefined : formatName(user);
export const displayName = user !== undefined ? user.name : undefined;

export function findName(): string | undefined {
  if (user === undefined) return undefined;
  return formatName(user);
}
