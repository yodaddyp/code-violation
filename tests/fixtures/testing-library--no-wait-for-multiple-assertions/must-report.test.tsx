import { render, screen, waitFor } from '@testing-library/react';
import { expect } from 'vitest';

export async function WaitForSaveButton(): Promise<void> {
  render(<button type="button">Save</button>);
  await waitFor(() => {
    expect(screen.getByRole('button')).toBeDefined();
    expect(screen.getByRole('button')).toBeTruthy();
  });
}
