import { useToasts } from '@src/features/toasts/store/selectors';
import type { Toast } from '@src/features/toasts/store/store';

/** What the `Toaster` view gets: the toasts, each passed on to its `Toast`. */
export interface ToasterPresenter {
  toasts: Toast[];
}

export const usePresenter = (): ToasterPresenter => {
  const toasts = useToasts();

  return { toasts };
};
