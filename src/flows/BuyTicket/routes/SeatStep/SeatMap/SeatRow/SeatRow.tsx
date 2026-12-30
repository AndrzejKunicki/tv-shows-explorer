import styles from './SeatRow.module.css';
import { Seat } from './Seat/Seat';
import type { SeatProps } from './Seat/logic/usePresenter';

/** A row as the hall plan has it (the same shape as `SeatRow` of the API). */
export interface SeatRowProps {
  row: string;
  seats: SeatProps['seat'][];
}

/** One row of the hall: its letter on both sides, the seats in between. */
export const SeatRow = ({ row, seats }: SeatRowProps) => (
  <div className={styles.row} role="group" aria-label={`Row ${row}`}>
    <span className={styles.letter} aria-hidden="true">
      {row}
    </span>
    {seats.map((seat) => (
      <Seat key={seat.id} seat={seat} />
    ))}
    <span className={styles.letter} aria-hidden="true">
      {row}
    </span>
  </div>
);
