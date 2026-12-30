import styles from './StepState.module.css';

interface StepStateProps {
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

/** While a step loads its choices: "Loading…"; when they failed: the error and "Try again". */
export const StepState = ({ isLoading, error, onRetry }: StepStateProps) => {
  if (isLoading) {
    return <p className={styles.message}>Loading…</p>;
  }
  if (error === null) {
    return null;
  }

  return (
    <div className={styles.error} role="alert">
      <p>Could not load: {error}</p>
      <button type="button" className={styles.retry} onClick={onRetry}>
        Try again
      </button>
    </div>
  );
};
