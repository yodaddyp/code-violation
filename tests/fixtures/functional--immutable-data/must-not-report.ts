interface User {
  readonly name: string;
}

export function mustNotReport(items: readonly string[], item: string, user: User): readonly unknown[] {
  return [[...items, item], items.toSorted(), items.with(0, 'x'), { ...user, name: 'b' }];
}
