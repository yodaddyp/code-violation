import { useEffect, useRef } from 'react';

export function useLatest(value: number): void {
  const ref = useRef(value);
  useEffect(() => {
    ref.current = value;
  });
}
