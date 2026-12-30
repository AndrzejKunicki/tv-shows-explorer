import styles from './Seat.module.css';
import { type SeatProps, usePresenter } from './logic/usePresenter';

/** One seat on the hall plan: free, taken or chosen. */
export const Seat = (props: SeatProps) => {
  const { number, isTaken, isSelected, label, handleClick } = usePresenter(props);

  return (
    <button
      type="button"
      className={styles.seat}
      data-taken={isTaken}
      aria-pressed={isSelected}
      aria-disabled={isTaken}
      aria-label={label}
      title={label}
      onClick={handleClick}
    >
      {number}
    </button>
  );
};
