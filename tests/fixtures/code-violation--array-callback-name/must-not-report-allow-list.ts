declare const values: (number | string | boolean | undefined)[];
declare const numbers: number[];
declare const texts: string[];

export const defined = values.filter(Boolean);
export const numeric = values.map(Number);
export const textual = numbers.map(String);
export const truthFlags = texts.map(Boolean);
export const firstTruthy = values.find(Boolean);
