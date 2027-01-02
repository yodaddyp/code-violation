import { render } from '@testing-library/react';
import { beforeEach } from 'vitest';

beforeEach(() => {
  render(<p>Hello</p>);
});
