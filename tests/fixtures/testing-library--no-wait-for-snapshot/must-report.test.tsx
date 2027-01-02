import { render, waitFor } from '@testing-library/react';
import { expect } from 'vitest';

export async function SnapshotParagraph(): Promise<void> {
  const view = render(<p>Hello</p>);
  await waitFor(() => {
    expect(view.asFragment()).toMatchSnapshot();
  });
}
