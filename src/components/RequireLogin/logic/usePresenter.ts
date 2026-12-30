import { useLocation } from 'react-router';
import type { UserStatus } from '@src/store/user/userSlice';
import { useAppSelector } from '@src/store/hooks';
import { selectUserStatus } from '@src/store/user/selectors';
import { buildLoginState, type LoginState } from '@src/utils/returnTo';

/** What the `RequireLogin` view gets: who the user is and how the login page brings them back here. */
export interface RequireLoginPresenter {
  status: UserStatus;
  loginState: LoginState;
}

export const usePresenter = (): RequireLoginPresenter => {
  const status = useAppSelector(selectUserStatus);
  const { pathname } = useLocation();
  const loginState = buildLoginState(pathname);

  return { status, loginState };
};
