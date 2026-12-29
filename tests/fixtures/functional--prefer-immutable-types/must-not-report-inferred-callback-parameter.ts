export function names(): readonly string[] {
  const people = [{ name: 'Ada' }, { name: 'Grace' }];
  return people.map((person) => person.name);
}
