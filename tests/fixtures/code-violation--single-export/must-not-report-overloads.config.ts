export default function load(value: string): string;
export default function load(value: number): number;
export default function load(value: string | number): string | number {
  return value;
}
