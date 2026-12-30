import type { ReactNode } from 'react';
import { Navigate } from 'react-router';
import { usePresenter } from './logic/usePresenter';

interface RequireLoginProps {
  children: ReactNode;
}

/**
 * A page only for a logged-in user (`Routes.tsx` wraps it): a guest goes to the login page, which brings them
 * back here. While the saved session is being checked nothing is shown, so a user does not see the login page.
 */
export const RequireLogin = ({ children }: RequireLoginProps) => {
  const { status, loginState } = usePresenter();

  if (status === 'checking') {
    return null;
  }
  if (status === 'guest') {
    return <Navigate to="/login" replace state={loginState} />;
  }

  return children;
};
