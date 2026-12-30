import { TicketDetails } from '@src/components/TicketDetails/TicketDetails';
import styles from './SummaryStep.module.css';
import { usePresenter } from './logic/usePresenter';

/** Step 4: the ticket as it will be, and "Buy ticket". */
export const SummaryStep = () => {
  const { details, isPending, error, handleBuy } = usePresenter();

  if (!details) {
    return null;
  }

  return (
    <section className={styles.step} aria-labelledby="summary-step-title">
      <h2 id="summary-step-title" className={styles.title}>
        Check your ticket
      </h2>
      <TicketDetails {...details} />
      {error && (
        <p className={styles.error} role="alert">
          Could not buy the ticket: {error}
        </p>
      )}
      <button type="button" className={styles.buy} aria-disabled={isPending} onClick={handleBuy}>
        {isPending ? 'Buying…' : 'Buy ticket'}
      </button>
    </section>
  );
};
