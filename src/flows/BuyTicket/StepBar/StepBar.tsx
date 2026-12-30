import { Link } from 'react-router';
import styles from './StepBar.module.css';
import { type StepBarProps, usePresenter } from './logic/usePresenter';

/** The steps of the purchase: where the user is, and links back to the steps already done. */
export const StepBar = (props: StepBarProps) => {
  const { items } = usePresenter(props);

  return (
    <nav aria-label="Purchase steps">
      <ol className={styles.steps}>
        {items.map(({ step, label, state, path }, index) => (
          <li key={step} className={styles.step} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
            <span className={styles.number}>{index + 1}</span>
            {path ? (
              <Link to={path} className={styles.link}>
                {label}
              </Link>
            ) : (
              <span>{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
