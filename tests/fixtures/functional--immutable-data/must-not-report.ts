export function addItem(items: readonly string[], item: string): readonly string[] {
  return [...items, item];
}
