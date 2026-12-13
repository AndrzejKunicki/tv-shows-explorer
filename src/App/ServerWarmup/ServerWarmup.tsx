import styles from './ServerWarmup.module.css';
import { type ServerWarmupProps, usePresenter } from './logic/usePresenter';

/**
 * The "Please stand by" screen of a cinema while the sleeping server wakes up (cold start of the free
 * hosting). It covers the whole app, because nothing works without the server; no countdown, since the
 * waiting time is not known.
 */
export const ServerWarmup = (props: ServerWarmupProps) => {
  const { isVisible, isFailed, title, text, screenRef } = usePresenter(props);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      ref={screenRef}
      className={styles.screen}
      data-state={props.state}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="warmup-title"
      aria-describedby="warmup-text"
    >
      <div className={styles.leader} aria-hidden="true">
        <div className={styles.sweep} />
        <span className={styles.standBy}>Please stand by</span>
      </div>
      <h1 id="warmup-title" className={styles.title}>
        {title}
      </h1>
      <p id="warmup-text" className={styles.text} role="status">
        {text}
      </p>
      {isFailed && (
        <button type="button" className={styles.retry} onClick={props.onRetry} autoFocus>
          Try again
        </button>
      )}
    </div>
  );
};
