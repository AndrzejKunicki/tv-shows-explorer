import styles from './SessionTimeline.module.css';
import { usePresenter, type SessionTimelineProps } from './logic/usePresenter';

/** What the chosen user did: one block per visit (the newest first), its events in words, in time order. */
export const SessionTimeline = (props: SessionTimelineProps) => {
  const { message, isError, visits } = usePresenter(props);

  return (
    <section className={styles.timeline} aria-label="History" aria-live="polite">
      {message && (
        <p className={styles.message} role={isError ? 'alert' : undefined}>
          {message}
        </p>
      )}
      {visits.map((visit) => (
        <article key={visit.key} className={styles.visit}>
          <header className={styles.header}>
            <h3 className={styles.title}>{visit.title}</h3>
            <p className={styles.meta}>{visit.meta}</p>
          </header>
          <ol className={styles.events}>
            {visit.events.map((event) => (
              <li key={event.key} className={styles.event} data-kind={event.kind}>
                <time className={styles.time}>{event.time}</time>
                <span>{event.text}</span>
              </li>
            ))}
          </ol>
        </article>
      ))}
    </section>
  );
};
