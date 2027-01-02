import { renderHook } from '@testing-library/react';
import { renderHook as renderHookAlias } from '@testing-library/react-hooks';
import * as preactTesting from '@testing-library/preact';
import * as browserReact from 'vitest-browser-react';
import { 'renderHook' as literalHook } from '@testing-library/react';
import { renderHook as unusedHook } from '@testing-library/preact';

export const counterHook = renderHook(() => 1);

export const aliasedHook = renderHookAlias(() => 2);

export const preactHook = preactTesting.renderHook(() => 3);
export const browserHook = browserReact.renderHook(() => 4);
export const bracketHook = browserReact['renderHook'](() => 5);
export const literalHookCall = literalHook(() => 6);
export { unusedHook };
