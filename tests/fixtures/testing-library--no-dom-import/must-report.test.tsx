import { render } from '@testing-library/react';
import { screen } from '@testing-library/dom';

export function ShowSaveButton(): void {
  render(<button type="button">Save</button>);
  screen.getByRole('button');
}
