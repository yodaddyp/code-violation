export function run(): void {
  try {
    console.log('x');
  } catch (error) {
    throw error;
  }
}

export function runWithFinally(): void {
  try {
    console.log('x');
  } catch (error) {
    throw error;
  } finally {
    console.log('done');
  }
}
