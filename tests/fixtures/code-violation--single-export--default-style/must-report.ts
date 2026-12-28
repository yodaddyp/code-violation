export default function mustReport(): string {
  return 'a';
}

export function helper(): string {
  return 'b';
}

export class Helper {}

export const settings = { retries: 3 };

export { join } from 'node:path';
export * from 'node:os';
