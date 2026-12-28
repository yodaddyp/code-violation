import { useMemo } from 'react';

export default function Total({ count }: { count: number }) {
  const doubled = useMemo(() => count * 2, []);
  return <div>{doubled}</div>;
}
