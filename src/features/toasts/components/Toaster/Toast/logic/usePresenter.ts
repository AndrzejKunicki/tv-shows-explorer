import { useEffect } from 'react';
import { hideToast } from '@src/features/toasts/store/actions';
import type { Toast } from '@src/features/toasts/store/store';

/** How long a toast stays on screen. */
export const TOAST_DURATION_MS = 3000;

/** A check mark for success, an exclamation mark for an error. */
export const ICON_PATHS = { success: 'm5 12.5 4.5 4.5L19 7.5', error: 'M12 7v6m0 4h.01' };

export interface ToastProps {
  toast: Toast;
}

/** What the `Toast` view gets: ready values and the close handler. */
export interface ToastPresenter {
  message: string;
  tone: Toast['tone'];
  iconPath: string;
  handleClose: () => void;
}

export const usePresenter = ({ toast }: ToastProps): ToastPresenter => {
  // A timer is an external source: it hides the toast on its own, the cleanup stops it if closed earlier
  useEffect(() => {
    const timer = setTimeout(() => hideToast(toast.id), TOAST_DURATION_MS);

    return () => clearTimeout(timer);
  }, [toast.id]);

  const handleClose = () => hideToast(toast.id);

  const iconPath = ICON_PATHS[toast.tone];

  return { message: toast.message, tone: toast.tone, iconPath, handleClose };
};
