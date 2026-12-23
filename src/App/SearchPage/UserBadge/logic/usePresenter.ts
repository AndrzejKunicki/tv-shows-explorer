import { useAppSelector } from '@src/store/hooks';
import { selectIsAdmin, selectUserEmail, selectUserStatus } from '@src/store/user/selectors';
import { trackEvent } from '@src/tasks/trackEvent';
import { logOut } from './tasks/logOut';

/** What the `UserBadge` view gets: who is logged in (null for a guest) and the logout handler. */
export interface UserBadgePresenter {
  /** False while the saved session is being checked, so the badge does not flash "Log in" for a user. */
  isVisible: boolean;
  email: string | null;
  /** An admin gets a link to the analytics page. */
  isAdmin: boolean;
  handleLogout: () => void;
}

export const usePresenter = (): UserBadgePresenter => {
  const status = useAppSelector(selectUserStatus);
  const email = useAppSelector(selectUserEmail);
  const isAdmin = useAppSelector(selectIsAdmin);
  const isVisible = status !== 'checking';

  const handleLogout = () => {
    // Recorded before the logout, while the event still belongs to the user's session
    trackEvent('logged_out', {});
    logOut();
  };

  return { isVisible, email, isAdmin, handleLogout };
};
