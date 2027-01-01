// @ts-expect-error TypeScript rejects export on an ambient module, but the parser still gives it to the rule.
export declare module 'config' {
  const retries: number;
}
