import { Link } from 'react-router';
import styles from './AnalyticsPage.module.css';
import { AdminKeyForm } from './AdminKeyForm/AdminKeyForm';
import { AnalyticsReport } from './AnalyticsReport/AnalyticsReport';
import { usePresenter } from './logic/usePresenter';

/** The admin page of the analytics (#/analytics): who used the app and what they did, visit by visit. */
export const AnalyticsPage = () => {
  const { isChecking, isLocked, isUnlocking, keyError, subjects, isRefreshing, refreshError, handleUnlock, handleRefresh } =
    usePresenter();

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Analytics</h1>
        <p className={styles.hint}>What people do in the app: each user and the guests, visit by visit.</p>
        <Link to="/" className={styles.back}>
          ← Back to search
        </Link>
      </header>
      {isChecking && <p className={styles.hint}>Loading…</p>}
      {isLocked && <AdminKeyForm error={keyError} isPending={isUnlocking} onSubmit={handleUnlock} />}
      {subjects && (
        <AnalyticsReport
          subjects={subjects}
          isRefreshing={isRefreshing}
          refreshError={refreshError}
          onRefresh={handleRefresh}
        />
      )}
    </section>
  );
};
