import { render, screen } from '@testing-library/react';

export function ShowSaveButton(): void {
  render(<button type="button">Save</button>);
  screen.getByRole('button', { name: /save/g });
}
