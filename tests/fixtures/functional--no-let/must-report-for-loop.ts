export function visitFirstThree(values: readonly number[], visit: (value: number | undefined) => void): void {
  for (let index = 0; index < 3; index += 1) {
    visit(values[index]);
  }
}
