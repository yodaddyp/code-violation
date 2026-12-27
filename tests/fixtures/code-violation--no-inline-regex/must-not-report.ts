export const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;

const trailingSpaces = /\s+$/;

export function trim(text: string): string {
  const leadingSpaces = /^\s+/;
  return text.replace(leadingSpaces, '').replace(trailingSpaces, '');
}

export const fromStringInConst = new RegExp('abc');

export function dynamicPattern(source: string): RegExp {
  return new RegExp(source);
}

export const typedPattern: RegExp = /abc/;
