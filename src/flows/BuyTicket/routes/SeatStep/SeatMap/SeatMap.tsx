import styles from './SeatMap.module.css';
import { SeatRow, type SeatRowProps } from './SeatRow/SeatRow';

interface SeatMapProps {
  rows: SeatRowProps[];
}

/** The hall plan: the screen in front, the rows behind it, and what the colours mean. */
export const SeatMap = ({ rows }: SeatMapProps) => (
  <div className={styles.map}>
    <div className={styles.hall}>
      <p className={styles.screen}>Screen</p>
      {rows.map((row) => (
        <SeatRow key={row.row} row={row.row} seats={row.seats} />
      ))}
    </div>
    <ul className={styles.legend} aria-label="Legend">
      <li data-kind="free">Free</li>
      <li data-kind="taken">Taken</li>
      <li data-kind="chosen">Your seat</li>
    </ul>
  </div>
);
