export function read(next: () => string | undefined): void {
  let line;
  while (line = next()) {
    console.log(line);
  }
  let other;
  if (other = next()) {
    console.log(other);
  }
}
