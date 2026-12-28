import { fileURLToPath, URL } from 'node:url';

export const repositoryRoot = fileURLToPath(new URL('..', import.meta.url));
