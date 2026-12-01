import { useAppSelector } from '@src/store/hooks';
import { selectToasts } from '@src/store/toasts/selectors';
import type { Toast } from '@src/store/toasts/toastsSlice';

/** What the `Toaster` view gets: the toasts, each passed on to its `Toast`. */
export interface ToasterPresenter {
  toasts: Toast[];
}

export const usePresenter = (): ToasterPresenter => {
  const toasts = useAppSelector(selectToasts);

  return { toasts };
};
