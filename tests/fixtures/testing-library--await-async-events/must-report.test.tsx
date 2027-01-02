import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';

export function ClickButton(): void {
  render(<button type="button">Save</button>);
  userEvent.click(screen.getByRole('button'));
}
