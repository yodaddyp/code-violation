export function check(value: number): string {
  if (value > 1) {
    return 'a';
  } else if (value > 0) {
    return 'b';
  }
  return 'c';
}
