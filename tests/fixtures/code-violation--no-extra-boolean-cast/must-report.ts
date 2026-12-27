export function run(value: string): void {
  if (!!value) {
    console.log('x');
  }
  if (Boolean(value)) {
    console.log('y');
  }
}
