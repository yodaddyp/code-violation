import * as preactTesting from '@testing-library/preact';
import { render } from '@testing-library/react';
import { renderHook } from '@testing-library/dom';

export const preactScreen = preactTesting.render(() => 1);
export const reactScreen = render(() => 2);
export const domHook = renderHook(() => 3);
