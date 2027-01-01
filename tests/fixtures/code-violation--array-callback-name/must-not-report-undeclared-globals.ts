interface User {
  name: string;
}

declare const values: (number | string | boolean | undefined)[];
declare const numbers: number[];
declare const texts: string[];
declare const urls: string[];
declare const users: User[];
declare const descending: boolean;
declare function byName(left: User, right: User): number;

export const defined = values.filter(Boolean);
export const numeric = values.map(Number);
export const textual = numbers.map(String);
export const truthFlags = texts.map(Boolean);
export const firstTruthy = values.find(Boolean);
export const absolute = numbers.map(Math.abs);
export const encoded = urls.map(encodeURIComponent);
export const defaultOrder = users.toSorted(descending ? byName : undefined);
