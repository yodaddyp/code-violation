import { other } from './other.ts';
import { readFileSync } from 'node:fs';

export const value = [other, readFileSync];
