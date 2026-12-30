import styles from './OptionButton.module.css';

interface OptionButtonProps {
  label: string;
  /** A second, quieter line (the cinema address). */
  detail?: string;
  /** The choice made earlier: going back to a step shows it. */
  isSelected: boolean;
  onClick: () => void;
}

/** One choice of a step (a cinema, a showtime): choosing it moves on to the next step. */
export const OptionButton = ({ label, detail, isSelected, onClick }: OptionButtonProps) => (
  <button type="button" className={styles.option} aria-pressed={isSelected} onClick={onClick}>
    <span className={styles.label}>{label}</span>
    {detail && <span className={styles.detail}>{detail}</span>}
  </button>
);
