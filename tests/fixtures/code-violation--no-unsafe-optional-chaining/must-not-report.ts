export function run(value?: { call: () => void }): void {
  value?.call();
}
