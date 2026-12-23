import type { RootState } from '@src/store/store';

export const selectUserEmail = (state: RootState) => state.user.email;
export const selectUserStatus = (state: RootState) => state.user.status;
export const selectIsAdmin = (state: RootState) => state.user.isAdmin;
