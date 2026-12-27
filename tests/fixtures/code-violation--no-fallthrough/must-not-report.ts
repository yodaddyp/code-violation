export function run(value: number): void {
  switch (value) {
    case 1:
    case 2:
      console.log('a');
      break;
    default:
      console.log('c');
  }
}
