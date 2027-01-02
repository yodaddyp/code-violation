interface User {
  id: string;
  active: boolean;
}

declare const users: User[];
declare const showActive: boolean;
declare const isCustomMatch: ((user: User) => boolean) | undefined;
declare const filterSettings: object;
declare const inactive: (user: User) => boolean;
declare const callbacks: [(user: User) => boolean];
declare function isActive(user: User): boolean;
declare function isInactive(user: User): boolean;

export const bothTernaryBranchesHaveConditionPrefix = users.filter(showActive ? isActive : isInactive);
export const bothNullishBranchesHaveConditionPrefix = users.filter(isCustomMatch ?? isActive);
export const bothOrBranchesHaveConditionPrefix = users.filter(isCustomMatch || isActive);
export const andOperandIsNotChecked = users.filter(filterSettings && inactive);
export const spreadArgumentIsNotChecked = users.filter(...callbacks);
