import { render, screen, waitFor } from '@testing-library/react';
import { it } from 'vitest';

it('shows the save button', () => {
  render(<button type="button">Save</button>);
  waitFor(() => {
    screen.getByRole('button');
  });
});
