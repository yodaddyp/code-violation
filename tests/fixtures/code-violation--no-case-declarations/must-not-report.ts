export function describe(kind: string): string {
  switch (kind) {
    case 'a': {
      const label = 'first';
      return label;
    }
    default:
      return 'other';
  }
}
