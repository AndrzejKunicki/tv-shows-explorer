import { useAppSelector } from '@src/store/hooks';
import { selectUserEmail, selectUserStatus } from '@src/store/user/selectors';
import { logOut } from './tasks/logOut';

/** What the `UserBadge` view gets: who is logged in (null for a guest) and the logout handler. */
export interface UserBadgePresenter {
  /** False while the saved session is being checked, so the badge does not flash "Log in" for a user. */
  isVisible: boolean;
  email: string | null;
  handleLogout: () => void;
}

export const usePresenter = (): UserBadgePresenter => {
  const status = useAppSelector(selectUserStatus);
  const email = useAppSelector(selectUserEmail);
  const isVisible = status !== 'checking';

  const handleLogout = () => {
    logOut();
  };

  return { isVisible, email, handleLogout };
};
