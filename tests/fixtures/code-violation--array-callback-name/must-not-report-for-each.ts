interface User {
  id: string;
}

declare const users: User[];
declare function logUser(user: User): void;
declare function saveUser(user: User): void;

export const logged = users.forEach(logUser);
export const saved = users.forEach(saveUser);
