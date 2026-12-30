import { OptionButton } from '@src/flows/BuyTicket/components/OptionButton/OptionButton';
import { StepState } from '@src/flows/BuyTicket/components/StepState/StepState';
import styles from './CinemaStep.module.css';
import { usePresenter } from './logic/usePresenter';

/** Step 1: the cinema. */
export const CinemaStep = () => {
  const { options, isLoading, error, handleRetry, handleChoose } = usePresenter();

  return (
    <section className={styles.step} aria-labelledby="cinema-step-title">
      <h2 id="cinema-step-title" className={styles.title}>
        Choose a cinema
      </h2>
      <StepState isLoading={isLoading} error={error} onRetry={handleRetry} />
      <div className={styles.options}>
        {options.map(({ id, name, address, isSelected }) => (
          <OptionButton
            key={id}
            label={name}
            detail={address}
            isSelected={isSelected}
            onClick={() => handleChoose(id)}
          />
        ))}
      </div>
    </section>
  );
};
