export const isFlag = (value: string): boolean => value.length > 0;
export const whereFlag = (value: string): boolean => value.length > 0;
export const whereKeeper = (kind: string) => (value: string): boolean => value === kind;
