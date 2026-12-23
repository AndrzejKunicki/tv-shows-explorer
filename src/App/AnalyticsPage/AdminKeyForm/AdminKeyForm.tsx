import styles from './AdminKeyForm.module.css';
import { usePresenter, type AdminKeyFormProps } from './logic/usePresenter';

/** Asks for the admin key: the analytics hold the emails and searches of everyone. */
export const AdminKeyForm = (props: AdminKeyFormProps) => {
  const { value, error, isPending, submitLabel, handleChange, handleSubmit } = usePresenter(props);

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <p className={styles.hint}>
        The analytics show the emails and searches of all users, so they are for the admin only. The key is kept until
        the page is reloaded.
      </p>
      <label className={styles.label} htmlFor="admin-key">
        Admin key
      </label>
      <input
        id="admin-key"
        className={styles.input}
        type="password"
        autoComplete="off"
        value={value}
        onChange={handleChange}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? 'admin-key-error' : undefined}
      />
      {error && (
        <p id="admin-key-error" className={styles.error} role="alert">
          {error}
        </p>
      )}
      <button type="submit" className={styles.submit} aria-disabled={isPending}>
        {submitLabel}
      </button>
    </form>
  );
};
