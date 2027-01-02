interface User {
  readonly id: string;
}

interface Settings {
  readonly user: string;
}

declare const user: User | undefined;
declare const users: readonly User[];
declare const settings: Settings;

export const settingsUser = user === undefined ? undefined : settings.user;
export const anonymous = user === undefined ? undefined : { user: 'anon' };
export const shadowedIds = user === undefined ? undefined : users.map((user) => user.id);
