import { Link } from 'react-router';
import styles from './UserBadge.module.css';
import { usePresenter } from './logic/usePresenter';

/** The current user's email with "Log out", or "Log in" for a guest. */
export const UserBadge = () => {
  const { isVisible, email, handleLogout } = usePresenter();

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
