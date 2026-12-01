import styles from './Toast.module.css';
import { type ToastProps, usePresenter } from './logic/usePresenter';

export const Toast = (props: ToastProps) => {
  const { message, tone, iconPath, handleClose } = usePresenter(props);

  return (
    <div className={styles.toast} data-tone={tone}>
      <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
        <path d={iconPath} />
      </svg>
      <span className={styles.message}>{message}</span>
      <button type="button" className={styles.close} aria-label="Dismiss notification" onClick={handleClose}>
        ×
      </button>
    </div>
  );
};
