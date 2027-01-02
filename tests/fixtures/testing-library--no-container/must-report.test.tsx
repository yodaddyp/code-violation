import { render } from '@testing-library/react';

export function FindParagraph(): void {
  const view = render(<p>Hello</p>);
  view.container.querySelector('p');
}
