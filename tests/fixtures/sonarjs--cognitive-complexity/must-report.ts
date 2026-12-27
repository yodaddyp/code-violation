export function classify(first: number, second: number, third: number): string {
  if (first > 0) {
    if (second > 0) {
      if (third > 0) {
        for (let index = 0; index < first; index += 1) {
          if (index % 2 === 0) {
            return 'even';
          }
        }
      } else if (second > 10) {
        return 'second';
      }
    } else if (third > 0) {
      return 'third';
    }
  }
  return 'none';
}
