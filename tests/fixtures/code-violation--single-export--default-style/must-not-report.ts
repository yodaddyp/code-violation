export const retries = 3;
export const sizes = ['s', 'm'] as const;
export enum Status {
  On,
  Off,
}
export type Mode = 'a' | 'b';
export interface Options {
  depth: number;
}
export default function anyName(): void {}
