import { render, screen } from '@testing-library/react';

export function ShowParagraph(): void {
  render(<p>Hello</p>);
  screen.debug();
}
