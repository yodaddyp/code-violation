export function run(value?: { call: () => void }): void {
  // @ts-expect-error The fixture needs the invalid code.
  (value?.call)();
}
