import { Link } from 'react-router';
import styles from './LoginPage.module.css';
import { usePresenter } from './logic/usePresenter';

/** A separate page with one field: logging in needs only an email, no password. */
export const LoginPage = () => {
  const { email, error, isPending, currentEmail, isReturning, handleChange, handleSubmit } = usePresenter();

  return (
    <section className={styles.page}>
      <form className={styles.card} onSubmit={handleSubmit} noValidate>
        <h1 className={styles.title}>Log in</h1>
        <p className={styles.hint}>
          Just your email, no password. Your favorites and tickets are kept for this email.
        </p>
        {isReturning && <p className={styles.current}>Log in to continue: you will come back to where you were.</p>}
        {currentEmail && <p className={styles.current}>You are logged in as {currentEmail}.</p>}
        <label className={styles.label} htmlFor="login-email">
          Email
        </label>
        <input
          id="login-email"
          className={styles.input}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={handleChange}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'login-error' : undefined}
        />
        {error && (
          <p id="login-error" className={styles.error} role="alert">
            {error}
          </p>
        )}
        <button type="submit" className={styles.submit} aria-disabled={isPending}>
          {isPending ? 'Logging in…' : 'Log in'}
        </button>
        <Link to="/" replace className={styles.back}>
          ← Back to search
        </Link>
      </form>
    </section>
  );
};
