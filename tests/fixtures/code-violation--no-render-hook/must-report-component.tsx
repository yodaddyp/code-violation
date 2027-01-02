import { renderHook } from '@testing-library/react';

export function CounterHookTest() {
  const counter = renderHook(() => 1);
  return <p>{counter.result.current}</p>;
}
