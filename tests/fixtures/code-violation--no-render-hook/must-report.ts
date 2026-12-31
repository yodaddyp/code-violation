import { renderHook } from '@testing-library/react';
import { renderHook as renderHookAlias } from '@testing-library/react-hooks';
import * as preactTesting from '@testing-library/preact';
import * as browserReact from 'vitest-browser-react';

export const counterHook = renderHook(() => 1);

export const aliasedHook = renderHookAlias(() => 2);

export const preactHook = preactTesting.renderHook(() => 3);
export const browserHook = browserReact.renderHook(() => 4);
