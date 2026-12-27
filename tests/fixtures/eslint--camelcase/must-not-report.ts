interface UserResponse {
  user_id: number;
}

export const readUserId = (response: UserResponse): number => response.user_id;

export const toUser = ({ user_id: userId }: UserResponse): { userId: number } => ({ userId });

export const toRequest = (userId: number): Record<string, number> => ({ 'user_id': userId });
