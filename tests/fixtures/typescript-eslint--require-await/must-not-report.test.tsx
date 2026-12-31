import { render, screen, waitFor } from '@testing-library/react';

export async function ShowSaveButton(): Promise<void> {
  render(<button type="button">Save</button>);
  await waitFor(() => screen.getByRole('button'));
}
