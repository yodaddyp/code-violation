import { render } from '@testing-library/react';

export function ShowSaveButton(): void {
  const { getByRole } = render(<button type="button">Save</button>);
  getByRole('button');
}
