import { codeViolation } from './src/index.ts';

export default [{ ignores: ['dist/', 'tests/fixtures/'] }, ...(await codeViolation())];
