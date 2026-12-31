import * as preactTesting from '@testing-library/preact';
import { render } from '@testing-library/react';
import { renderHook } from '@testing-library/dom';

const { render: preactRender } = preactTesting;

export const preactScreen = preactTesting.render(() => 1);
export const reactScreen = render(() => 2);
export const domHook = renderHook(() => 3);
export const computedMember = preactTesting[renderHook](() => 4);
export const destructuredScreen = preactRender(() => 5);
