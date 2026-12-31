declare module '@testing-library/react' {
  export const render: any;
  export const renderHook: any;
}
declare module '@testing-library/react-hooks';
declare module '@testing-library/preact';
declare module 'vitest-browser-react';
declare module '@/test/test-utils';
declare module '@/test/render-hook';
declare const vi: { importActual(path: string): Promise<any> };
declare const jest: { requireActual(path: string): any };
