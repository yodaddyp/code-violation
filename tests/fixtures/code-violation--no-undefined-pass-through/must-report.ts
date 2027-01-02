interface User {
  readonly name: string;
}

declare const user: User | undefined;
declare function formatName(user: User): string;

export const formattedName = user === undefined ? undefined : formatName(user);
export const reversedName = undefined === user ? undefined : formatName(user);

export function findName(): string | undefined {
  if (user === undefined) return undefined;
  return formatName(user);
}

export function findNameWithBareReturn(): string | undefined {
  if (user === undefined) return;
  return formatName(user);
}
