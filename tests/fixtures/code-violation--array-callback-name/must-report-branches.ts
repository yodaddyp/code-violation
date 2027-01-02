interface User {
  id: string;
  active: boolean;
}

declare const users: User[];
declare const showActive: boolean;
declare const isCustomMatch: ((user: User) => boolean) | undefined;
declare const filterSettings: object;
declare function isActive(user: User): boolean;
declare function inactive(user: User): boolean;

export const elseBranchHasNoConditionPrefix = users.filter(showActive ? isActive : inactive);
export const fallbackHasNoConditionPrefix = users.filter(isCustomMatch ?? inactive);
export const fallbackOrHasNoConditionPrefix = users.filter(isCustomMatch || inactive);
export const andRightOperandHasNoConditionPrefix = users.filter(filterSettings && inactive);
