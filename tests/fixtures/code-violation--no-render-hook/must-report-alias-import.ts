import { renderHook } from '@/test/test-utils';
import * as testUtils from '@/test/test-utils';
import defaultUtils from '@/test/test-utils';

export const aliasHook = renderHook(() => 1);
export const aliasNamespaceHook = testUtils.renderHook(() => 2);
export const aliasDefaultHook = defaultUtils.renderHook(() => 3);
