interface User {
  id: string;
  active: boolean;
}

declare const users: User[];
declare const comparatorsByField: Record<string, (left: User, right: User) => number>;
declare const selectedField: string;

export const inlineFunctionIsLeftToNoInlineArrayCallback = users.filter((user) => user.active);
export const dynamicKeyHasNoNameToCheck = users.toSorted(comparatorsByField[selectedField]);
export const templateKeyWithExpression = users.toSorted(comparatorsByField[`by${selectedField}`]);
export const numericKey = users.toSorted(comparatorsByField[0]);
