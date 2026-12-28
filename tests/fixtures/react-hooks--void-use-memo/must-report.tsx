import { useMemo } from 'react';

export default function Page() {
  useMemo(() => {
    console.info('Page');
  }, []);
  return <div />;
}
