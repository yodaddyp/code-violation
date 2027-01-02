import { render, screen } from '@testing-library/react';

export async function ReadSaveButton(): Promise<void> {
  render(<button type="button">Save</button>);
  await screen.getByRole('button');
}
