import { fireEvent, render, screen, waitFor } from '@testing-library/react';

export async function ClickSaveButton(): Promise<void> {
  render(<button type="button">Save</button>);
  await waitFor(() => {
    fireEvent.click(screen.getByRole('button'));
  });
}
