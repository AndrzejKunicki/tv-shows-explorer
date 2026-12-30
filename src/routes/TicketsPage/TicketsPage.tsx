import { Link } from 'react-router';
import { TicketDetails } from '@src/components/TicketDetails/TicketDetails';
import styles from './TicketsPage.module.css';
import { usePresenter } from './logic/usePresenter';

/** The user's upcoming tickets, the soonest first (only for a logged-in user: `RequireLogin` in Routes.tsx). */
export const TicketsPage = () => {
  const { items, isLoading, error, isEmpty, handleRetry } = usePresenter();

  return (
    <section className={styles.page}>
      <Link to="/" className={styles.back}>
        ← Back to search
      </Link>
      <h1 className={styles.title}>My tickets</h1>
      {isLoading && <p className={styles.message}>Loading…</p>}
      {error && (
        <div className={styles.error} role="alert">
          <p>Could not load your tickets: {error}</p>
          <button type="button" className={styles.retry} onClick={handleRetry}>
            Try again
          </button>
        </div>
      )}
      {isEmpty && (
        <p className={styles.message}>
          No upcoming tickets yet. Find a show and press “Buy ticket” on its card.
        </p>
      )}
      <ol className={styles.list} aria-label="Upcoming tickets">
        {items.map(({ id, details }) => (
          <li key={id}>
            <TicketDetails {...details} />
          </li>
        ))}
      </ol>
    </section>
  );
};
