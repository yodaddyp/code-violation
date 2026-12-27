export const sum = (numbers: number[]): number => {
  const current = numbers.length;
  return current;
};

export const countKeys = (props: Record<string, string>, ref: string): number => Object.keys(props).length + ref.length;
