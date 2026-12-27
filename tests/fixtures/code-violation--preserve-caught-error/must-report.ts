export function run(): void {
  try {
    console.log('x');
  } catch (error) {
    throw new Error('failed');
  }
}

export function runAgain(): void {
  try {
    console.log('x');
  } catch (error) {
    throw new Error('failed', { cause: new Error('other') });
  }
}

export function runShadowed(): void {
  try {
    console.log('x');
  } catch (error) {
    {
      const error = new Error('other');
      throw new Error('failed', { cause: error });
    }
  }
}
