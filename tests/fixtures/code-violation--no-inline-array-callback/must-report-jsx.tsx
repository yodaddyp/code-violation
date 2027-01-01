interface User {
  id: string;
  name: string;
  active: boolean;
}

declare const users: User[];
declare function UserRow(props: { key?: string; user?: User; label?: string }): null;
declare function ActiveRow(props: { key?: string }): null;
declare function IdleRow(props: { key?: string }): null;

export const blockRows = users.map((user) => {
  return <UserRow key={user.id} user={user} />;
});
export const rowsWithLogic = users.map((user) => {
  const label = user.name.trim();
  return <UserRow key={user.id} label={label} />;
});
export const conditionalRows = users.map((user) => (user.active ? <ActiveRow key={user.id} /> : <IdleRow key={user.id} />));
