import { render, screen, waitFor } from '@testing-library/react';

export function WaitForSaveButton(): void {
  render(<button type="button">Save</button>);
  waitFor(() => {
    screen.getByRole('button');
  });
}
