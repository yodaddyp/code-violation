import { fireEvent, render, screen } from '@testing-library/react';

export async function ClickSaveButton(): Promise<void> {
  render(<button type="button">Save</button>);
  await fireEvent.click(screen.getByRole('button'));
}
