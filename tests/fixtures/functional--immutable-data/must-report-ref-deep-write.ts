import { useRef } from 'react';

export function useItems(): void {
  const ref = useRef({ items: ['a'] });
  ref.current.items.push('b');
}
