interface User {
  id: string;
  active: boolean;
}

declare const users: User[];
declare const showActive: boolean;
declare const isCustomMatch: ((user: User) => boolean) | undefined;
declare function isActive(user: User): boolean;
declare function isInactive(user: User): boolean;

export const bothTernaryBranchesHaveConditionPrefix = users.filter(showActive ? isActive : isInactive);
export const bothNullishBranchesHaveConditionPrefix = users.filter(isCustomMatch ?? isActive);
export const bothOrBranchesHaveConditionPrefix = users.filter(isCustomMatch || isActive);
