export function bump(): number {
  const box = { current: 1 };
  box.current = 2;
  return box.current;
}
