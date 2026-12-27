import { useMemo } from 'react';

export default function Page() {
  const total = useMemo(async () => 1, []);
  return <div>{String(total)}</div>;
}
