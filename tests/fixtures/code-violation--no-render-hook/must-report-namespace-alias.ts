import * as reactTesting from '@testing-library/react';

const { renderHook } = reactTesting;
const { renderHook: renamedHook } = reactTesting;
const memberHook = reactTesting.renderHook;
const { renderHook: defaultedHook = () => 0 } = reactTesting;

export const destructuredCall = renderHook(() => 1);
export const renamedCall = renamedHook(() => 2);
export const memberCall = memberHook(() => 3);
export const defaultedCall = defaultedHook(() => 4);
