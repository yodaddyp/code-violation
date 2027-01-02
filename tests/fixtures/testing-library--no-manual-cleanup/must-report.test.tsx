import { cleanup, render } from '@testing-library/react';

export function RenderAndClean(): void {
  render(<p>Hello</p>);
  cleanup();
}
