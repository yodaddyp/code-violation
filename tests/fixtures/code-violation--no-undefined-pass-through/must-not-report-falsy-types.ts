interface User {
  readonly name: string;
}

declare const count: number | undefined;
declare const label: string | undefined;
declare const flag: boolean | undefined;
declare const nullableUser: User | null | undefined;
declare function format(value: number): string;
declare function shout(value: string): string;
declare function describeFlag(value: boolean): string;
declare function formatName(user: User | null): string;

export const formattedCount = count === undefined ? undefined : format(count);
export const shouted = label === undefined ? undefined : shout(label);
export const described = flag === undefined ? undefined : describeFlag(flag);
export const negated = flag === false ? undefined : describeFlag(true);
export const formattedNullableName = nullableUser === undefined ? undefined : formatName(nullableUser);
