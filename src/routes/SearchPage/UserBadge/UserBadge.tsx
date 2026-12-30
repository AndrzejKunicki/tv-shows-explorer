import { Link } from 'react-router';
import styles from './UserBadge.module.css';
import { usePresenter } from './logic/usePresenter';

/**
 * The current user's email with "My tickets" (while tickets are on), "Analytics" (for an admin) and "Log out",
 * or "Log in" for a guest.
 */
export const UserBadge = () => {
  const { isVisible, email, isAdmin, hasTickets, handleLogout } = usePresenter();

  if (!isVisible) {
    return null;
  }

  return (
    <div className={styles.badge}>
      {email ? (
        <>
          <span className={styles.email} title={email}>
            {email}
          </span>
          {hasTickets && (
            <Link to="/tickets" className={styles.action}>
              My tickets
            </Link>
          )}
          {isAdmin && (
            <Link to="/analytics" className={styles.action}>
              Analytics
            </Link>
          )}
          <button type="button" className={styles.action} onClick={handleLogout}>
            Log out
          </button>
        </>
      ) : (
        <Link to="/login" className={styles.action}>
          Log in
        </Link>
      )}
    </div>
  );
};
