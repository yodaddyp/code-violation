export function pick(first: boolean, second: boolean): number {
  if (first) {
    return 1;
  } else if (second) {
    return 2;
  }
  return 3;
}
