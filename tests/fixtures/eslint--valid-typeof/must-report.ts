declare const value: unknown;
declare const kind: string;

export const same = typeof value === kind;
