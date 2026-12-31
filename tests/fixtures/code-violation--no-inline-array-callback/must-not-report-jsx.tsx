interface User {
  id: string;
  name: string;
}

declare const users: User[];
declare const groups: { title: string }[];
declare function UserRow(props: { key?: string; user?: User }): null;

export const rows = users.map((user) => <UserRow key={user.id} user={user} />);
export const items = users.map((user) => <li key={user.id}>{user.name}</li>);
export const sections = groups.map((group) => <><h2>{group.title}</h2></>);
export const forEachRows = users.forEach((user) => <UserRow key={user.id} user={user} />);
