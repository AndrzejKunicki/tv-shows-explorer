import { StepState } from '@src/flows/BuyTicket/components/StepState/StepState';
import styles from './SeatStep.module.css';
import { SeatMap } from './SeatMap/SeatMap';
import { usePresenter } from './logic/usePresenter';

/** Step 3: the seat on the hall plan, then "Continue". */
export const SeatStep = () => {
  const { rows, isLoading, error, chosenLabel, canContinue, handleRetry, handleContinue } = usePresenter();

  return (
    <section className={styles.step} aria-labelledby="seat-step-title">
      <h2 id="seat-step-title" className={styles.title}>
        Choose a seat
      </h2>
      <StepState isLoading={isLoading} error={error} onRetry={handleRetry} />
      {rows.length > 0 && <SeatMap rows={rows} />}
      <div className={styles.footer}>
        <p className={styles.chosen} aria-live="polite">
          {chosenLabel ?? 'No seat chosen yet'}
        </p>
        <button type="button" className={styles.continue} aria-disabled={!canContinue} onClick={handleContinue}>
          Continue
        </button>
      </div>
    </section>
  );
};
