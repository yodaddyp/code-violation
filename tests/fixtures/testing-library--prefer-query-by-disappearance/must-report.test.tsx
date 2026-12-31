import { render, screen, waitForElementToBeRemoved } from '@testing-library/react';

export async function WaitForParagraphRemoval(): Promise<void> {
  render(<p>Hello</p>);
  await waitForElementToBeRemoved(() => screen.getByText('Hello'));
}
