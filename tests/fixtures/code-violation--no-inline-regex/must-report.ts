export const collapsed = 'a  b'.replace(/\s+/g, ' ');

export function hasAbc(text: string): boolean {
  if (/abc/.test(text)) {
    return true;
  }
  return false;
}

export const options = { pattern: /abc/ };

export const patterns = [/a/, /b/];

export let mutablePattern = /abc/;

export const withDefault = (pattern = /abc/): RegExp => pattern;
