export function run(): void {
  try {
    console.log('x');
  } catch (error) {
    const wrapped = new Error('other', { cause: error });
    console.log(wrapped);
  }
}
