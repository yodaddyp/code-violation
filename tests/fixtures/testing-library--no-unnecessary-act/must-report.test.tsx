import { act, render } from '@testing-library/react';

export function RenderInAct(): void {
  act(() => {
    render(<p>Hello</p>);
  });
}
