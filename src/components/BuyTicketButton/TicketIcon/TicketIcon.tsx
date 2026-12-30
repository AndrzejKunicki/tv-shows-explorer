import styles from './TicketIcon.module.css';

/** A cinema ticket with a tear line; drawn in the text colour of its parent (`currentColor`), hidden from readers. */
export const TicketIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
    <path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-6z" />
    <path d="M14 5v14" strokeDasharray="2 2" />
  </svg>
);
