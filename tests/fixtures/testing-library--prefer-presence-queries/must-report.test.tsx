import { render, screen } from '@testing-library/react';
import { expect } from 'vitest';

export function ExpectParagraph(): void {
  render(<p>Hello</p>);
  expect(screen.queryByText('Hello')).toBeTruthy();
}
