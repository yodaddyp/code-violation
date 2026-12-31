import * as preactTesting from '@testing-library/preact';
import { render } from '@testing-library/react';

const renderHook = 'render';
const { render: preactRender } = preactTesting;

export const preactScreen = preactTesting.render(() => 1);
export const reactScreen = render(() => 2);
export const computedMember = preactTesting[renderHook](() => 3);
export const destructuredScreen = preactRender(() => 4);
