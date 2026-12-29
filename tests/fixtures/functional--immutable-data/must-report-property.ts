export function rename(): { name: string } {
  const user = { name: 'a' };
  user.name = 'b';
  return user;
}
