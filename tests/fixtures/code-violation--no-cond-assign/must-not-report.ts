export function read(next: () => string | undefined): void {
  let line = next();
  while (line !== undefined) {
    console.log(line);
    line = next();
  }
}
