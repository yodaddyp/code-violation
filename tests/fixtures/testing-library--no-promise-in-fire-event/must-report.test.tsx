import { fireEvent, render, screen } from '@testing-library/react';

export function ClickSaveButton(): void {
  render(<button type="button">Save</button>);
  // @ts-expect-error fireEvent.click rejects a promise
  fireEvent.click(screen.findByRole('button'));
}
