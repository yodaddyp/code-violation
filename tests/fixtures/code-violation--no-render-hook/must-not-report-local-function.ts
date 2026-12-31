function renderHook(value: number): number {
  return value;
}

export const localValue = renderHook(3);

export function runWithParameter(renderHook: () => number): number {
  return renderHook();
}
