import { render, screen } from '@testing-library/react';
import { expect } from 'vitest';

export function ExpectParentOfText(): void {
  render(<p>Hello</p>);
  const parent = screen.getByText('Hello').parentElement;
  expect(parent).toBeTruthy();
}
