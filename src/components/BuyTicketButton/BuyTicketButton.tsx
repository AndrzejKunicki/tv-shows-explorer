import { Link } from 'react-router';
import styles from './BuyTicketButton.module.css';
import { TicketIcon } from './TicketIcon/TicketIcon';
import { type BuyTicketButtonProps, usePresenter } from './logic/usePresenter';

/** "Buy ticket" on a show card (behind the `buy-ticket` flag): opens the ticket purchase of the show. */
export const BuyTicketButton = (props: BuyTicketButtonProps) => {
  const { isVisible, path, label, handleClick } = usePresenter(props);

  if (!isVisible) {
    return null;
  }

  return (
    <Link to={path} className={styles.button} aria-label={label} title={label} onClick={handleClick}>
      <TicketIcon />
      Buy ticket
    </Link>
  );
};
