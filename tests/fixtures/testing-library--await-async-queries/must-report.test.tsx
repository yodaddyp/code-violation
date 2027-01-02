import { render, screen } from '@testing-library/react';

export function FindSaveButton(): void {
  render(<button type="button">Save</button>);
  screen.findByRole('button');
}
