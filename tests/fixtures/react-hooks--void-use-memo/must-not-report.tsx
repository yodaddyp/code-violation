import { useMemo } from 'react';

export default function Page({ count }: { count: number }) {
  const doubled = useMemo(() => count * 2, [count]);
  return <div>{doubled}</div>;
}
