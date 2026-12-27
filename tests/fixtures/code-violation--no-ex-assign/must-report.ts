export function run(): void {
  try {
    console.log('x');
  } catch (error) {
    error = new Error('other');
    console.log(error);
  }
}
