declare const count: number | null;
declare const label: string | undefined;
declare function format(value: number | null): string;

export const nullable = count === null ? null : format(count);
export const zeroed = count === 0 ? undefined : format(count);
export const loose = count == undefined ? undefined : format(count);
export const fallback = label === undefined ? undefined : 'none';
export const missing = count === undefined ? 'missing' : format(count);
export const empty = label === '' ? undefined : 'none';

export function unlabelled(): string | undefined {
  if (label === undefined) return undefined;
  return 'none';
}
