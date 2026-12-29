export function addItem(items: readonly string[], item: string): readonly string[] {
  const copy = [...items];
  copy.push(item);
  return copy;
}
