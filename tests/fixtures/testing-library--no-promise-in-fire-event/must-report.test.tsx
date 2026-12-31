import { fireEvent, render, screen } from '@testing-library/react';

export function ClickSaveButton(): void {
  render(<button type="button">Save</button>);
  const loose: any = screen;
  fireEvent.click(loose.findByRole('button'));
}
