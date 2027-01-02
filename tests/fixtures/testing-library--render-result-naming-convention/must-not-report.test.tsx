import { render } from '@testing-library/react';

export function UnmountParagraph(): void {
  const result = render(<p>Hello</p>);
  result.unmount();
}
