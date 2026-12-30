import { Link } from 'react-router';
import styles from './BuyTicketButton.module.css';
import { type BuyTicketButtonProps, usePresenter } from './logic/usePresenter';

/** "Buy ticket" on a show card (behind the `buy-ticket` flag): opens the ticket purchase of the show. */
export const BuyTicketButton = (props: BuyTicketButtonProps) => {
  const { isVisible, path, label, handleClick } = usePresenter(props);

  if (!isVisible) {
    return null;
  }

  return (
    <Link to={path} className={styles.button} aria-label={label} title={label} onClick={handleClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
        <path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-6z" />
        <path d="M14 5v14" strokeDasharray="2 2" />
      </svg>
      Buy ticket
    </Link>
  );
};
