import { OptionButton } from '@src/flows/BuyTicket/components/OptionButton/OptionButton';
import { StepState } from '@src/flows/BuyTicket/components/StepState/StepState';
import styles from './ShowtimeStep.module.css';
import { usePresenter } from './logic/usePresenter';

/** Step 2: the showtime, day by day, for the next days. */
export const ShowtimeStep = () => {
  const { cinemaName, days, isEmpty, isLoading, error, handleRetry, handleChoose } = usePresenter();

  return (
    <section className={styles.step} aria-labelledby="showtime-step-title">
      <h2 id="showtime-step-title" className={styles.title}>
        Choose a showtime at {cinemaName}
      </h2>
      <StepState isLoading={isLoading} error={error} onRetry={handleRetry} />
      {isEmpty && <p className={styles.empty}>No showtimes in the next days.</p>}
      {days.map((day) => (
        <div key={day.date} className={styles.day}>
          <h3 className={styles.dayName}>{day.label}</h3>
          <div className={styles.times}>
            {day.times.map(({ id, time, isSelected }) => (
              <OptionButton key={id} label={time} isSelected={isSelected} onClick={() => handleChoose(id)} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};
