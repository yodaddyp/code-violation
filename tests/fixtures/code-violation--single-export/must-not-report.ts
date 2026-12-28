export const retries = 3;
export const negative = -1;
export const mode = 'fast';
export const label = `fast`;
export const sizes = ['s', 'm'] as const;
export const limits = { depth: 2, names: ['a'] } as const satisfies Record<string, unknown>;
export enum Status {
  On,
  Off,
}
export const enum Direction {
  Up,
}
export type Mode = 'a' | 'b';
export interface Options {
  depth: number;
}
export function mustNotReport(value: string): void;
export function mustNotReport(value: number): void;
export function mustNotReport(value: unknown): void {
  String(value);
}
