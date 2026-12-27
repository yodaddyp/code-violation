export function run(): void {
  try {
    console.log('x');
  } catch (error) {
    throw new Error('failed', { cause: error });
  }
}
