import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { it } from 'vitest';

it('saves', () => {
  render(<button type="button">Save</button>);
  userEvent.click(screen.getByRole('button'));
});
