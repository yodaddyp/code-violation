import { renderHook } from './must-not-report-test-utils.ts';
import * as testUtils from './must-not-report-test-utils.ts';

export const relativeHook = renderHook(() => 1);
export const relativeNamespaceHook = testUtils.renderHook(() => 2);
