import { useEffect, useRef } from 'react';

export function useTimer(value: number): void {
  const timerRef = useRef(value);
  useEffect(() => {
    timerRef.current = value;
  });
}
