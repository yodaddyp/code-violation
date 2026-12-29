export function sumFirstThree(values: readonly number[]): number {
  const sum = { total: 0 };
  for (let index = 0; index < 3; index += 1) {
    sum.total += values[index] ?? 0;
  }
  return sum.total;
}
