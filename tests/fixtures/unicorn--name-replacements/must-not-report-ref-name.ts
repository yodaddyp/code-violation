import { useEffect, useRef } from 'react';

export function useLatest(value: number): void {
  const latestRef = useRef(value);
  useEffect(() => {
    latestRef.current = value;
  });
}
