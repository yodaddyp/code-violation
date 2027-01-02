interface User {
  id: string;
  name: string;
  items: string[];
}

declare const users: User[];
declare const labels: { label(user: User): string };
declare function userLabel(user: User): string;
declare function labelOf(field: keyof User): (user: User) => string;
declare function tolabel(user: User): string;
declare function itemsOf(user: User): string[];
declare function labelOfValue<T>(value: T): string;
declare function encodeURIComponent(user: User): string;
type Mapper = (user: User) => string;

export const names = users.map(userLabel);
export const namesByMember = users.map(labels.label);
export const namesByFactory = users.map(labelOf('name'));
export const lowercased = users.map(tolabel);
export const flatItems = users.flatMap(itemsOf);
export const arrayFromIdentifier = Array.from(users, userLabel);
export const arrayFromFactory = Array.from(users, labelOf('name'));
export const namesByAssertion = users.map(<Mapper>userLabel);
export const namesByInstantiation = users.map(labelOfValue<User>);
export const shadowedGlobal = users.map(encodeURIComponent);
export class Formatter {
  format(user: User): string {
    return user.name;
  }

  all(): string[] {
    return users.map(this.format);
  }
}
