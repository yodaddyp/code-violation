import { useState } from 'react';

export default function Counter({ isEnabled }: { isEnabled: boolean }) {
  if (isEnabled) {
    useState(0);
  }
  return <div />;
}
