import * as rtl from '@testing-library/react';
import * as u from '@/test/test-utils';

const { renderHook: requiredHook } = require('@testing-library/react');
export const requireCall = requiredHook(() => 1);
export const dynamicImportCall = async () => (await import('@testing-library/react')).renderHook(() => 2);
export const importActualCall = async () => (await vi.importActual('@testing-library/react')).renderHook(() => 3);
export const requireActualCall = jest.requireActual('@testing-library/react').renderHook(() => 4);
const movedLibrary = rtl;
export const movedCall = movedLibrary.renderHook(() => 5);
let assignedHook: typeof rtl.renderHook;
({ renderHook: assignedHook } = rtl);
export const assignedCall = assignedHook(() => 6);
const { ...restLibrary } = rtl;
export const restCall = restLibrary.renderHook(() => 7);
export const castCall = (rtl as typeof rtl).renderHook(() => 8);
export const nonNullCall = rtl!.renderHook(() => 9);
export const nestedChainCall = u.rtl.renderHook(() => 10);
export const templateKeyCall = rtl[`renderHook`](() => 11);
