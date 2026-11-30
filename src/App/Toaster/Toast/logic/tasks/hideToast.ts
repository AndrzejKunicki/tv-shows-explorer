import { toastsStore } from '@src/store/toasts/toastsStore';

/** Hides the toast: after its time on screen, or when the user closes it. */
export const hideToast = (id: string) => {
  const items = toastsStore.get().items.filter((toast) => toast.id !== id);
  toastsStore.set({ items });
};
